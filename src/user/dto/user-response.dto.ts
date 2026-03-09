import { Expose, plainToInstance } from 'class-transformer';
import { User } from '../entities/user.entity';

export class UserResponseDto {
  user: UserDto;

  static fromEntity(user: User, token: string): UserResponseDto {
    return {
      user: UserDto.fromEntity(user, token),
    };
  }
}

export class UserDto {
  @Expose() email: string;
  @Expose() username: string;
  @Expose() bio?: string;
  @Expose() image?: string;
  @Expose() token: string;

  static fromEntity(user: User, token: string): UserDto {
    return plainToInstance(
      UserDto,
      { ...user, token },
      { excludeExtraneousValues: true },
    );
  }
}
