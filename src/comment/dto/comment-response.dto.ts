import { Expose, plainToInstance } from 'class-transformer';
import { User } from 'src/user/entities/user.entity';
import { Comment } from '../entities/comment.entity';
import { ProfileResponseDto } from 'src/user/dto/profile-response.dto';

export class CommentResponseDto {
  @Expose()
  id: number;

  @Expose()
  createdAt: string;

  @Expose()
  updatedAt: string;

  @Expose()
  body: string;

  @Expose()
  author: User;

  static fromEntity(comment: Comment, isFollowingAuthor: boolean = false) {
    return plainToInstance(
      CommentResponseDto,
      {
        ...comment,
        author: ProfileResponseDto.fromEntity(
          comment.author,
          isFollowingAuthor,
        ),
      },
      { excludeExtraneousValues: true },
    );
  }
}
