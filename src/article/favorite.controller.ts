import { Controller, Delete, Param, Post } from '@nestjs/common';
import { FavoriteService } from './favorite.service';
import ActiveUser from 'src/iam/authentication/decorators/active-user.decorator';
import { ActiveUserData } from 'src/iam/authentication/interfaces/active-user-data.interface';

@Controller('articles/:slug/favorite')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Post()
  setFavoriteArticle(
    @Param('slug') slug: string,
    @ActiveUser('sub') userId: ActiveUserData['sub'],
  ) {
    return this.favoriteService.setFavoriteArticle(slug, userId);
  }

  @Delete()
  unFavoriteArticle(
    @Param('slug') slug: string,
    @ActiveUser('sub') userId: ActiveUserData['sub'],
  ) {
    return this.favoriteService.unFavoriteArticle(slug, userId);
  }
}
