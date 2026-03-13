import { Expose, plainToInstance, Type } from 'class-transformer';
import { Article } from '../entities/article.entity';
import { ProfileResponseDto } from 'src/user/dto/profile-response.dto';

// todo make wrapped article response tdo
export class ArticleResponseDto {
  @Expose()
  slug: string;

  @Expose()
  title: string;

  @Expose()
  description: string;

  @Expose()
  body: string;

  @Expose()
  tagList: string[];

  @Expose()
  @Type(() => String)
  createdAt: string;

  @Expose()
  @Type(() => String)
  updatedAt: string;

  @Expose()
  favorited: boolean;

  @Expose()
  favoritesCount: number;

  @Expose()
  @Type(() => ProfileResponseDto)
  author: ProfileResponseDto;

  static fromEntity(
    article: Article | null,
    favorited: boolean,
    following: boolean,
    overrides?: Partial<ArticleResponseDto>,
  ) {
    if (!article) {
      return null;
    }
    return plainToInstance(
      ArticleResponseDto,
      {
        ...article,
        tagList: article.tags.map((tag) => tag.tagName),
        favoritesCount: article.favoritedBy.length,
        favorited,
        description: article.desc,
        author: { ...article.author, following },
        ...overrides,
      },
      { excludeExtraneousValues: true },
    );
  }
}
