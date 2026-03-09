import { Expose, plainToInstance } from 'class-transformer';
import { User } from '../entities/user.entity';

export class UserWrapperResponseDto {
  user: UserResponseDto;

  static fromEntity(user: User, token: string): UserWrapperResponseDto {
    return {
      user: UserResponseDto.fromEntity(user, token),
    };
  }
}

export class UserResponseDto {
  @Expose() email: string;
  @Expose() username: string;
  @Expose() bio?: string;
  @Expose() image?: string;
  @Expose() token: string;

  static fromEntity(user: User, token: string): UserResponseDto {
    return plainToInstance(
      UserResponseDto,
      { ...user, token },
      { excludeExtraneousValues: true },
    );
  }
}
