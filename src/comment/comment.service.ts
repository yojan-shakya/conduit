import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Comment } from './entities/comment.entity';
import { EntityNotFoundError, Repository } from 'typeorm';
import { CommentResponseDto } from './dto/comment-response.dto';
import { Article } from 'src/article/entities/article.entity';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepository: Repository<Comment>,
    @InjectRepository(Article)
    private readonly articleRepository: Repository<Article>,
  ) {}

  async create(
    { body }: CreateCommentDto,
    slug: string,
    loggedInUserId: number,
  ) {
    // todo check article exists
    // todo error handling

    const article = await this.articleRepository.findOneOrFail({
      where: { slug },
    });

    const comment = this.commentRepository.create({
      article: { id: article.id },
      author: { id: loggedInUserId },
      body,
    });

    await this.commentRepository.save(comment);

    const savedComment = await this.commentRepository.findOne({
      where: { id: comment.id },
      relations: ['author'],
    });

    if (!savedComment) {
      throw new InternalServerErrorException();
    }

    return CommentResponseDto.fromEntity(savedComment);
  }

  async getCommentsFromArticle(slug: string, loggedInUserId: number) {
    // todo error handling
    const article = await this.articleRepository.findOneOrFail({
      where: { slug },
    });

    const comments = await this.commentRepository.find({
      where: { articleId: article.id },
      relations: {
        author: {
          followers: {
            follower: true,
          },
        },
      },
    });

    return comments.map((comment) => {
      return CommentResponseDto.fromEntity(
        { ...comment },
        comment.author.followers.some(
          (follower) => follower.followerId === loggedInUserId,
        ),
      );
    });
  }

  async deleteComment(slug: string, commentId: number, loggedInUserId: number) {
    try {
      const comment = await this.commentRepository.findOneOrFail({
        where: {
          id: commentId,
          article: { slug },
        },
      });

      if (comment.authorId !== loggedInUserId) {
        throw new ForbiddenException('Not authorized to delete comment.');
      }
      await this.commentRepository.remove(comment);
    } catch (err) {
      if (err instanceof EntityNotFoundError) {
        throw new NotFoundException('Comment not found');
      }
      throw err;
    }
  }
}
