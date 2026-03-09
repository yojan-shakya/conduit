import {
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserSignUpRequestDto } from './dto/sign-up.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { UserLoginRequestDto } from './dto/log-in.dto';
import { JwtService } from '@nestjs/jwt';
import jwtConfig from '../config/jwt.config';
import { type ConfigType } from '@nestjs/config';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { ActiveUserData } from './interfaces/active-user-data.interface';
import { randomUUID } from 'crypto';
import { RefreshToken } from './entities/refresh-token.entity';
import { HashingService } from '../hashing/hashing.service';
import { UserWrapperResponseDto } from 'src/user/dto/user-response.dto';

@Injectable()
export class AuthenticationService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
    private readonly hashingService: HashingService,
    private readonly jwtService: JwtService,
    @Inject(jwtConfig.KEY)
    private readonly jwtConfigiguration: ConfigType<typeof jwtConfig>,
  ) {}

  async signUp({ user: requestUser }: UserSignUpRequestDto) {
    // todo priority, check dupli email and response handling
    const dbUser = await this.userRepository.findOneBy([
      { email: requestUser.email },
      {
        username: requestUser.username,
      },
    ]);

    if (dbUser?.email === requestUser.email) {
      throw new ConflictException('Email already exists');
    }

    if (dbUser?.username === requestUser.username) {
      throw new ConflictException('Username already exists');
    }

    const user = new User();
    user.email = requestUser.email;
    user.username = requestUser.username;
    user.password = await this.hashingService.hash(requestUser.password);

    const savedUser = await this.userRepository.save(user);
    const { accessToken } = await this._generateTokens(
      savedUser.id,
      savedUser.email,
    );
    return UserWrapperResponseDto.fromEntity(savedUser, accessToken);
  }

  async signIn({ user: requestUser }: UserLoginRequestDto) {
    const dbUser = await this.userRepository.findOneByOrFail({
      email: requestUser.email,
    });

    if (!dbUser) {
      throw new UnauthorizedException('User does not exist.');
    }

    const isEqual = await this.hashingService.compare(
      requestUser.password,
      dbUser.password,
    );

    if (!isEqual) {
      throw new UnauthorizedException('Password does not match.');
    }

    const { accessToken } = await this._generateTokens(dbUser.id, dbUser.email);

    return UserWrapperResponseDto.fromEntity(dbUser, accessToken);
  }

  async refreshTokens(refreshTokenDto: RefreshTokenDto) {
    try {
      // todo create separate interface for refreshToken payload
      const { sub, refreshTokenId } = await this.jwtService.verifyAsync<
        Pick<ActiveUserData, 'sub'> & { refreshTokenId: string }
      >(refreshTokenDto.refreshToken, this.jwtConfigiguration);

      const user = await this.userRepository.findOneByOrFail({
        id: sub,
      });

      const refreshTokenRow = await this.refreshTokenRepository.findOneBy({
        userId: user.id,
      });

      // todo abstract away refresh token handling in service
      if (!refreshTokenRow) {
        throw new UnauthorizedException('Invalid Refresh Token');
      }

      if (refreshTokenRow.refreshTokenId !== refreshTokenId) {
        await this.refreshTokenRepository.remove(refreshTokenRow);
        throw new UnauthorizedException('Invalid Refresh Token');
      }

      return await this._generateTokens(user.id, user.email);
    } catch {
      throw new UnauthorizedException('Invalid Refresh Token');
    }
  }

  async _generateTokens(userId: number, email: string) {
    // TODO: make sure this is unique
    const refreshTokenId = randomUUID();
    await this.refreshTokenRepository.upsert({ refreshTokenId, userId }, [
      'userId',
    ]);

    const [accessToken, refreshToken] = await Promise.all([
      await this.jwtService.signAsync(
        {
          sub: userId,
          email,
        },
        {
          issuer: this.jwtConfigiguration.issuer,
          audience: this.jwtConfigiguration.audience,
          secret: this.jwtConfigiguration.secret,
          expiresIn: this.jwtConfigiguration.accessTokenTtl,
        },
      ),
      this.jwtService.signAsync(
        {
          sub: userId,
          refreshTokenId,
        },
        {
          issuer: this.jwtConfigiguration.issuer,
          audience: this.jwtConfigiguration.audience,
          secret: this.jwtConfigiguration.secret,
          expiresIn: this.jwtConfigiguration.refreshTokenTtl,
        },
      ),
    ]);

    return { accessToken, refreshToken };
  }
}
