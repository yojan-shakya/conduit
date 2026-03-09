import { Type } from 'class-transformer';
import {
  IsDefined,
  IsNotEmpty,
  IsNotEmptyObject,
  ValidateNested,
} from 'class-validator';
import { UserLoginDto } from './log-in.dto';

export class UserSignUpDto extends UserLoginDto {
  @IsNotEmpty()
  username: string;
}

export class UserSignUpRequestDto {
  @ValidateNested()
  @IsDefined()
  @IsNotEmptyObject()
  @Type(() => UserSignUpDto)
  user: UserSignUpDto;
}
