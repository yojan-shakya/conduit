import { User } from 'src/user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';
import { Article } from './article.entity';

@Entity()
export class FavoriteArticle {
  @CreateDateColumn()
  createdAt: Date;

  @PrimaryColumn()
  userId: number;

  @PrimaryColumn()
  articleId: number;

  @ManyToOne(() => User, (user) => user.favoriteArticle)
  user: User;

  @ManyToOne(() => Article, (article) => article.favoritedBy)
  article: Article;
}
