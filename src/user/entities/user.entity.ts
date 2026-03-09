import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { UserFollow } from './user-follows.entity';
import { FavoriteArticle } from 'src/article/entities/favorite-article.entity';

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

  @OneToMany(() => UserFollow, (userFollow) => userFollow.follower)
  followers: UserFollow[];

  @OneToMany(() => UserFollow, (userFollow) => userFollow.following)
  following: UserFollow[];

  @OneToMany(() => FavoriteArticle, (favoriteArticle) => favoriteArticle.user)
  favoriteArticle: FavoriteArticle[];
}
