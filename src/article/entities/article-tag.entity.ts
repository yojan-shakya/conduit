import { CreateDateColumn, Entity, ManyToOne, PrimaryColumn } from 'typeorm';
import { Article } from './article.entity';
import { Tag } from 'src/tags/entities/tag.entity';

@Entity()
export class ArticleTag {
  @PrimaryColumn()
  tagId: number;

  @PrimaryColumn()
  articleId: number;

  @CreateDateColumn()
  createdDate: Date;

  @ManyToOne(() => Tag, (tag) => tag.id)
  tag: number;

  @ManyToOne(() => Article, (article) => article.id)
  article: number;
}
