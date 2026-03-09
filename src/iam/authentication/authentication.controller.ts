import { Body, Controller, Post } from '@nestjs/common';
import { AuthenticationService } from './authentication.service';
import { Auth } from './decorators/auth.decorator';
import { AUTH_TYPE } from './enum/auth-type.enum';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { UserSignUpRequestDto } from './dto/sign-up.dto';
import { UserLoginRequestDto } from './dto/log-in.dto';

@Auth(AUTH_TYPE.NONE)
@Controller('users')
export class AuthenticationController {
  constructor(private readonly authService: AuthenticationService) {}

  @Post()
  signUp(@Body() userSignUpRequestDto: UserSignUpRequestDto) {
    console.log(userSignUpRequestDto, 'dto');
    return this.authService.signUp(userSignUpRequestDto);
  }

  @Post('login')
  signIn(@Body() userLoginRequestDto: UserLoginRequestDto) {
    return this.authService.signIn(userLoginRequestDto);
  }

  @Post('refresh-token')
  refreshToken(@Body() refreshTokenDto: RefreshTokenDto) {
    return this.authService.refreshTokens(refreshTokenDto);
  }
}
