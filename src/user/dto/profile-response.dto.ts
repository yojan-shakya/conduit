import { Expose, plainToInstance } from 'class-transformer';
import { User } from '../entities/user.entity';
import { BaseUserResponseDto } from './user-response.dto';
import { OmitType } from '@nestjs/mapped-types';

export class ProfileResponseDto extends OmitType(BaseUserResponseDto, [
  'email',
]) {
  @Expose()
  following: boolean;

  static fromEntity(user: User, following: boolean): ProfileResponseDto {
    return plainToInstance(
      ProfileResponseDto,
      { ...user, following },
      {
        excludeExtraneousValues: true,
      },
    );
  }
}
