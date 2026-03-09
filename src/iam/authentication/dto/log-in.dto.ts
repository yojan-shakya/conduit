import { Type } from 'class-transformer';
import { IsEmail, MinLength, ValidateNested } from 'class-validator';

export class UserLoginDto {
  @IsEmail()
  // todo @IsNotEmpty() - see what the diff is with and without
  email: string;

  // todo: character requirements
  @MinLength(8)
  password: string;
}

export class UserLoginRequestDto {
  @ValidateNested()
  @Type(() => UserLoginDto)
  user: UserLoginDto;
}
