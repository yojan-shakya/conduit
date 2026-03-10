import { Controller, Post, Body, Get, Param, Delete } from '@nestjs/common';
import { ArticleService } from './article.service';
import { WrappedCreateArticleDto } from './dto/create-article.dto';
import ActiveUser from 'src/iam/authentication/decorators/active-user.decorator';
import { ActiveUserData } from 'src/iam/authentication/interfaces/active-user-data.interface';
@Controller('articles')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  create(
    @Body() createArticleDto: WrappedCreateArticleDto,
    @ActiveUser('sub') userId: ActiveUserData['sub'],
  ) {
    return this.articleService.create(createArticleDto, userId);
  }

  @Get('/feed')
  getFeed(@ActiveUser('sub') loggedInUserId: ActiveUserData['sub']) {
    return this.articleService.getFeed(loggedInUserId);
  }

  @Get('/:slug')
  getArticle(
    @Param('slug') slug: string,
    @ActiveUser('sub') loggedInUserId: ActiveUserData['sub'],
  ) {
    return this.articleService.getArticle(slug, loggedInUserId);
  }

  @Delete('/:slug')
  deleteArticle(
    @Param('slug') slug: string,
    @ActiveUser('sub') loggedInUserId: ActiveUserData['sub'],
  ) {
    return this.articleService.deleteArticle(slug, loggedInUserId);
  }
}
