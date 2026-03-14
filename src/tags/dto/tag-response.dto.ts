import { Expose } from 'class-transformer';
import { Tag } from '../entities/tag.entity';

export class TagResponseDto {
  @Expose()
  tags: string[];

  static fromEntity(tags: Tag[]) {
    return {
      tags: tags.map((tag) => tag.name),
    };
  }
}
