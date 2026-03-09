import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
import ActiveUser from 'src/iam/authentication/decorators/active-user.decorator';

@Controller('profiles')
export class ProfileController {
  constructor(private readonly userService: UserService) {}

  @Get('/:username')
  getProfile(
    @Param('username') username: string,
    @ActiveUser('sub') userId: number,
  ) {
    return this.userService.getProfile(username, userId);
  }
}
