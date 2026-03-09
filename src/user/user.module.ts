import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { UserFollow } from './entities/user-follows.entity';
import { HashingModule } from 'src/shared/hashing/hashing.module';
import { ProfileController } from './profile.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, UserFollow]), HashingModule],
  controllers: [UserController, ProfileController],
  providers: [UserService],
})
export class UserModule {}
