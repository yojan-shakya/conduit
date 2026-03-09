import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Article } from './entities/article.entity';
import { ArticleTag } from './entities/article-tag.entity';
import { FavoriteArticle } from './entities/favorite-article.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Article, ArticleTag, FavoriteArticle])],

  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}
