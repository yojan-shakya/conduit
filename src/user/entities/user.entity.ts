import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserFollow } from './user-follows.entity';
import { FavoriteArticle } from 'src/article/entities/favorite-article.entity';

@Entity({
  name: 'users',
})
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column()
  username: string;

  @Column()
  bio?: string;

  @Column()
  image?: string;

  @OneToMany(() => UserFollow, (userFollow) => userFollow.follower)
  followers: UserFollow[];

  @OneToMany(() => UserFollow, (userFollow) => userFollow.follower)
  following: UserFollow[];

  @OneToMany(() => FavoriteArticle, (favoriteArticle) => favoriteArticle.user)
  favoriteArticle: FavoriteArticle[];
}
