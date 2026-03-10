import { ArticleTag } from 'src/article/entities/article-tag.entity';
import { Entity, OneToMany, PrimaryColumn } from 'typeorm';

@Entity()
export class Tag {
  @PrimaryColumn()
  name: string;

  @OneToMany(() => ArticleTag, (articleTag) => articleTag.tagName)
  article: ArticleTag[];
}
