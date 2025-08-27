import { Controller, Get, Inject, UseGuards } from '@nestjs/common';
import { IUserService } from 'Interfaces/IServices/IUserService';
import { SERVICE_TOKENS } from 'Shared/constants';
import { currentUser } from 'Shared/Decorators/currentUser.decorator';
import { UserToken } from './models/userToke.model';
import { serialize } from 'Shared/Interceptors/serialize.interceptor';
import { getUserDto } from './DTOs/getUser.dto';
import { AuthGuard } from 'src/Auth/Gaurds/auth.guard';

@Controller('user')
export class UserController {
  constructor(
    @Inject(SERVICE_TOKENS.IUserService)
    private readonly userService: IUserService,
  ) {}
  @serialize(getUserDto)
  @UseGuards(AuthGuard)
  @Get()
  async profile(@currentUser() user: UserToken) {
    return await this.userService.findOne({ where: { id: user.sub } });
  }
}
