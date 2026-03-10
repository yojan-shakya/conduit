import { User } from 'src/user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { FavoriteArticle } from './favorite-article.entity';
import { ArticleTag } from './article-tag.entity';
import { Comment } from 'src/comment/entities/comment.entity';

@Entity()
export class Article {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  authorId: number;

  @Column({ unique: true })
  slug: string;

  @Column()
  title: string;

  @Column()
  desc?: string;

  @Column()
  body: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User)
  author: User;

  @OneToMany(
    () => FavoriteArticle,
    (favoriteArticle) => favoriteArticle.article,
  )
  favoritedBy: FavoriteArticle[];

  @OneToMany(() => ArticleTag, (articleTag) => articleTag.article)
  tags: ArticleTag[];

  @OneToMany(() => Comment, (comment) => comment.article)
  comments: Comment[];
}
