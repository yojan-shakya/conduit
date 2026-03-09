import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  ValidateNested,
} from 'class-validator';

export class UserLoginDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  // todo: character requirements
  @IsNotEmpty()
  @MinLength(8)
  password: string;
}

export class UserLoginRequestDto {
  @ValidateNested()
  @Type(() => UserLoginDto)
  user: UserLoginDto;
}
