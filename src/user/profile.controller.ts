import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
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

  @Post('/:username/follow')
  followUser(
    @Param('username') username: string,
    @ActiveUser('sub') currUserId: number,
  ) {
    return this.userService.followUser(username, currUserId);
  }

  @Delete('/:username/follow')
  unfollowUser(
    @Param('username') username: string,
    @ActiveUser('sub') currUserId,
  ) {
    return this.userService.unfollowUser(username, currUserId);
  }
}
