import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserWrapperResponseDto } from './dto/user-response.dto';
import { WrappedUpdateUserDto } from './dto/update-user.dto';
import { HashingService } from 'src/shared/hashing/hashing.service';
import { UserFollow } from './entities/user-follows.entity';
import { ProfileResponseDto } from './dto/profile-response.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(UserFollow)
    private userFollowRepository: Repository<UserFollow>,
    private hashingService: HashingService,
  ) {}

  async getCurrUser(userId: number) {
    const user = await this.userRepository.findOneByOrFail({
      id: userId,
    });

    return UserWrapperResponseDto.fromEntity(user, '');
  }

  async updateCurrUser(
    { user: requestUser }: WrappedUpdateUserDto,
    userId: number,
  ) {
    // todo priority: token invalidation
    if (requestUser.username || requestUser.email) {
      const existingUser = await this.userRepository
        .createQueryBuilder('user')
        .where('(user.email = :email AND user.id != :id)', {
          email: requestUser.email,
          id: userId,
        })
        .orWhere('(user.username = :username AND user.id != :id)', {
          username: requestUser.username,
          id: userId,
        })
        .getOne();

      if (existingUser && existingUser?.email === requestUser.email) {
        throw new ConflictException('Email already exists');
      }
      if (existingUser && existingUser?.username === requestUser.username) {
        throw new ConflictException('Username already exists');
      }
    }

    const updatedUser = await this.userRepository.findOneByOrFail({
      id: userId,
    });

    if (requestUser.email) {
      updatedUser.email = requestUser.email;
    }

    if (requestUser.username) {
      updatedUser.username = requestUser.username;
    }

    if (requestUser.bio) {
      updatedUser.bio = requestUser.bio;
    }

    if (requestUser.image) {
      updatedUser.image = requestUser.image;
    }

    if (requestUser.password) {
      updatedUser.password = await this.hashingService.hash(
        requestUser.password,
      );
    }

    const savedUser = await this.userRepository.save(updatedUser);

    return UserWrapperResponseDto.fromEntity(savedUser, '');
  }

  async getProfile(followingUsername: string, userId: number) {
    // todo priority - check username is following username is different than users' username
    const followingUser = await this.userRepository.findOne({
      where: { username: followingUsername },
    });

    if (!followingUser) {
      throw new BadRequestException('Username doesnt exist.');
    }

    const isFollowing = await this.userFollowRepository.exists({
      where: { followingId: followingUser.id, followerId: userId },
    });

    return ProfileResponseDto.fromEntity(followingUser, isFollowing);
  }

  async followUser(username: string, userId: number) {
    // todo handle already followed case
    const followingUser = await this.userRepository.findOne({
      where: { username },
    });

    if (!followingUser) {
      throw new BadRequestException('User does not exist.');
    }

    await this.userFollowRepository.insert({
      followerId: userId,
      followingId: followingUser.id,
    });

    return ProfileResponseDto.fromEntity(followingUser, true);
  }

  async unfollowUser(username: string, userId: number) {
    const followingUser = await this.userRepository.findOne({
      where: { username },
    });

    if (!followingUser) {
      throw new BadRequestException('User does not exist.');
    }

    await this.userFollowRepository.delete({
      followerId: userId,
      followingId: followingUser.id,
    });

    return ProfileResponseDto.fromEntity(followingUser, false);
  }
}
