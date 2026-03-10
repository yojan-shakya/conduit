import {
  Controller,
  Post,
  Body,
  Param,
  Get,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { CommentService } from './comment.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import ActiveUser from 'src/iam/authentication/decorators/active-user.decorator';
import { ActiveUserData } from 'src/iam/authentication/interfaces/active-user-data.interface';

@Controller('articles/:slug/comments')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post()
  create(
    @Body() createCommentDto: CreateCommentDto,
    @Param('slug') slug: string,
    @ActiveUser('sub') loggedInUserId: ActiveUserData['sub'],
  ) {
    return this.commentService.create(createCommentDto, slug, loggedInUserId);
  }

  @Get()
  getCommentsFromArticle(
    @Param('slug') slug: string,
    @ActiveUser('sub') loggedInUserId: ActiveUserData['sub'],
  ) {
    return this.commentService.getCommentsFromArticle(slug, loggedInUserId);
  }

  @Delete(':commentId')
  deleteComment(
    @Param('slug') slug: string,
    @Param('commentId', ParseIntPipe) commentId: number,
    @ActiveUser('sub') loggedInUserId: ActiveUserData['sub'],
  ) {
    return this.commentService.deleteComment(slug, commentId, loggedInUserId);
  }
}
