import { Module } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';
import { Comment } from './entities/comment.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from 'src/article/entities/article.entity';
import { UserFollow } from 'src/user/entities/user-follows.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comment]),
    TypeOrmModule.forFeature([Article]),
    TypeOrmModule.forFeature([UserFollow]),
  ],
  controllers: [CommentController],
  providers: [CommentService],
})
export class CommentModule {}
