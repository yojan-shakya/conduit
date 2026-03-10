import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { WrappedCreateArticleDto } from './dto/create-article.dto';
import { EntityNotFoundError, Repository } from 'typeorm';
import { Article } from './entities/article.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ArticleTag } from './entities/article-tag.entity';
import { Tag } from 'src/tags/entities/tag.entity';
import { ArticleResponseDto } from './dto/article-response.dto';
import { UserFollow } from 'src/user/entities/user-follows.entity';

let slugCounter = 0;
@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
    @InjectRepository(ArticleTag)
    private readonly articleTagRepository: Repository<ArticleTag>,
    @InjectRepository(Tag)
    private readonly tagRepository: Repository<Tag>,
    @InjectRepository(UserFollow)
    private readonly userFollowRepository: Repository<UserFollow>,
  ) {}

  async getFeed(loggedInUserId: number) {
    const articles = await this.articleRepository
      .createQueryBuilder('article')
      .innerJoin(UserFollow, 'follow', 'follow.followingId = article.authorId')
      .leftJoinAndSelect('article.author', 'author')
      .leftJoinAndSelect('article.tags', 'tags')
      .leftJoinAndSelect('article.favoritedBy', 'favoritedBy')
      .where('follow.followerId = :loggedInUserId', { loggedInUserId })
      .getMany();

    return articles.map((article) => {
      return ArticleResponseDto.fromEntity(
        article,
        article.favoritedBy.some((user) => user.userId === loggedInUserId),
        true,
      );
    });
  }

  async create({ article }: WrappedCreateArticleDto, currUserId: number) {
    // todo use transactions and refactor (reduce db calls)

    const { tagList } = article;
    // article creation
    const newArticle = this.articleRepository.create({
      body: article.body,
      desc: article.description,
      title: article.title,
      // todo make slugs
      slug: 'slug-' + slugCounter,
      authorId: currUserId,
    });
    slugCounter++;
    let savedArticle = await this.articleRepository.save(newArticle);

    // tag creation
    await this.tagRepository.upsert(
      tagList.map((tag) => ({
        name: tag,
      })),
      ['name'],
    );

    // join table creation
    await this.articleTagRepository
      .createQueryBuilder()
      .insert()
      .values(
        tagList.map((tag) => ({
          articleId: savedArticle.id,
          tagName: tag,
        })),
      )
      .execute();

    // get saved article
    // todo remove this if possible
    const createdArticle = await this.articleRepository.findOne({
      where: {
        id: savedArticle.id,
      },
      relations: {
        author: true,
        tags: true,
        // todo favoritedBy is used for count only, create a separate column for favorite count
        favoritedBy: true,
      },
    });

    if (!createdArticle) {
      throw new InternalServerErrorException('Article coundnt be created.');
    }

    // following logic
    const isUserFollows = await this.userFollowRepository.exists({
      where: { followingId: createdArticle?.author.id, followerId: currUserId },
    });

    return ArticleResponseDto.fromEntity(createdArticle, false, isUserFollows);
  }

  async getArticle(slug: string, loggedInUserId: number) {
    const article = await this.articleRepository.findOne({
      where: { slug },
      relations: {
        author: true,
        tags: true,
        favoritedBy: true,
      },
    });

    const favorited =
      article?.favoritedBy.some((user) => user.userId === loggedInUserId) ||
      false;

    const isUserFollows = await this.userFollowRepository.exists({
      where: { followingId: article?.author.id, followerId: loggedInUserId },
    });

    return ArticleResponseDto.fromEntity(article, favorited, isUserFollows);
  }

  async deleteArticle(slug: string, loggedInUserId: number) {
    try {
      const article = await this.articleRepository.findOneOrFail({
        where: {
          slug,
        },
      });

      if (article.authorId !== loggedInUserId) {
        throw new BadRequestException('Not authorized to delete');
      }

      await this.articleRepository.remove(article);
      return;
    } catch (err) {
      if (err instanceof EntityNotFoundError) {
        throw new NotFoundException('Article not found');
      }
      throw err;
    }
  }
}
