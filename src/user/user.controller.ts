import { Body, Controller, Get, Put } from '@nestjs/common';
import { UserService } from './user.service';
import ActiveUser from 'src/iam/authentication/decorators/active-user.decorator';
import { ActiveUserData } from 'src/iam/authentication/interfaces/active-user-data.interface';
import { UpdateUserDto, WrappedUpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getCurrUser(@ActiveUser('sub') userId: ActiveUserData['sub']) {
    return this.userService.getCurrUser(userId);
  }

  @Put()
  updateCurrUser(
    @ActiveUser('sub') userId: ActiveUserData['sub'],
    @Body() wrappedUpdateUserDto: WrappedUpdateUserDto,
  ) {
    return this.userService.updateCurrUser(wrappedUpdateUserDto, userId);
  }
}
