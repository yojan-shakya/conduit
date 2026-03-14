import { Controller, Get } from '@nestjs/common';
import { TagsService } from './tags.service';
import { Auth } from 'src/iam/authentication/decorators/auth.decorator';
import { AUTH_TYPE } from 'src/iam/authentication/enum/auth-type.enum';

@Controller('tags')
@Auth(AUTH_TYPE.NONE)
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Get()
  findAll() {
    return this.tagsService.findAll();
  }
}
