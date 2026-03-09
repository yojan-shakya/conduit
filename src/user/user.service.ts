import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserWrapperResponseDto } from './dto/user-response.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}

  async getCurrUser(userId: number) {
    const user = await this.userRepository.findOneByOrFail({
      id: userId,
    });

    return UserWrapperResponseDto.fromEntity(user, '');
  }
}
