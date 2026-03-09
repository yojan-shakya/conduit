import { ArticleTag } from 'src/article/entities/article-tag.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Tag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => ArticleTag, (articleTag) => articleTag.tagId)
  article: ArticleTag[];
}
