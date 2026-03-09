import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsOptional, IsString, ValidateNested } from 'class-validator';
import { UserSignUpDto } from 'src/iam/authentication/dto/sign-up.dto';

export class UpdateUserDto extends PartialType(UserSignUpDto) {
  @IsOptional()
  @IsString()
  image?: string;

  @IsString()
  @IsOptional()
  bio: string;
}

export class WrappedUpdateUserDto {
  @ValidateNested()
  @Type(() => UpdateUserDto)
  user: UpdateUserDto;
}
