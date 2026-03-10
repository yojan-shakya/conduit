import { CreateDateColumn, Entity, ManyToOne, PrimaryColumn } from 'typeorm';
import { Article } from './article.entity';
import { Tag } from 'src/tags/entities/tag.entity';

@Entity()
export class ArticleTag {
  @PrimaryColumn()
  articleId: number;

  @CreateDateColumn()
  createdDate: Date;

  @PrimaryColumn()
  tagName: string;

  @ManyToOne(() => Tag, (tag) => tag.name)
  tag: Tag;

  @ManyToOne(() => Article, (article) => article.id, { onDelete: 'CASCADE' })
  article: Article;
}
