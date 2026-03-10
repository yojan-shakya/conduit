import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserFollow } from './user-follows.entity';
import { FavoriteArticle } from 'src/article/entities/favorite-article.entity';
import { Comment } from 'src/comment/entities/comment.entity';

@Entity({
  name: 'users',
})
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ unique: true })
  username: string;

  @Column({ nullable: true })
  bio?: string;

  @Column({ nullable: true })
  image?: string;

  @OneToMany(() => Comment, (comment) => comment.author)
  comments: Comment[];

  @OneToMany(() => UserFollow, (userFollow) => userFollow.following)
  followers: UserFollow[];

  @OneToMany(() => UserFollow, (userFollow) => userFollow.follower)
  following: UserFollow[];

  @OneToMany(() => FavoriteArticle, (favoriteArticle) => favoriteArticle.user)
  favoriteArticle: FavoriteArticle[];
}
