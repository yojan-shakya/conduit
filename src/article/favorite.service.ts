import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Article } from './entities/article.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FavoriteArticle } from './entities/favorite-article.entity';
import { ArticleResponseDto } from './dto/article-response.dto';

@Injectable()
export class FavoriteService {
  constructor(
    @InjectRepository(FavoriteArticle)
    private readonly favoriteArticleRepo: Repository<FavoriteArticle>,
    @InjectRepository(Article)
    private readonly articleRepo: Repository<Article>,
  ) {}

  async setFavoriteArticle(slug: string, userId: number) {
    const article = await this.articleRepo.findOne({
      where: { slug },
      relations: {
        favoritedBy: true,
        author: { followers: true },
        tags: true,
      },
    });

    if (!article) {
      throw new NotFoundException('Article cannot be found.');
    }

    const favArticleObj = this.favoriteArticleRepo.create({
      articleId: article.id,
      userId,
    });
    await this.favoriteArticleRepo.save(favArticleObj);

    return ArticleResponseDto.fromEntity(
      article,
      true,
      article.author.followers.some(
        (follower) => follower.followerId === userId,
      ),
      {
        favoritesCount: article.favoritedBy.length + 1,
      },
    );
  }

  async unFavoriteArticle(slug: string, userId: number) {
    const article = await this.articleRepo.findOne({
      where: { slug },
      relations: {
        favoritedBy: true,
        author: { followers: true },
        tags: true,
      },
    });

    if (!article) {
      throw new NotFoundException('Article cannot be found.');
    }

    await this.favoriteArticleRepo.delete({
      articleId: article.id,
    });

    return ArticleResponseDto.fromEntity(
      article,
      false,
      article.author.followers.some(
        (follower) => follower.followerId === userId,
      ),
      {
        favoritesCount: article.favoritedBy.length - 1,
      },
    );
  }
}
