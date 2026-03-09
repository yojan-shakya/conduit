import { Expose, plainToInstance } from 'class-transformer';
import { User } from '../entities/user.entity';

export class UserWrapperResponseDto {
  user: AuthResponseDto;

  static fromEntity(user: User, token: string): UserWrapperResponseDto {
    return {
      user: AuthResponseDto.fromEntity(user, token),
    };
  }
}

export class BaseUserResponseDto {
  @Expose() email: string;
  @Expose() username: string;
  @Expose() bio?: string;
  @Expose() image?: string;
}

export class UserResponseDto extends BaseUserResponseDto {
  static fromEntity(user: User): UserResponseDto {
    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }
}
export class AuthResponseDto extends BaseUserResponseDto {
  @Expose() token: string;

  static fromEntity(user: User, token: string): AuthResponseDto {
    return plainToInstance(
      AuthResponseDto,
      { ...user, token },
      { excludeExtraneousValues: true },
    );
  }
}
