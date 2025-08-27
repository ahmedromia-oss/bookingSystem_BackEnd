import { Body, Controller, Inject, Post } from '@nestjs/common';
import { SERVICE_TOKENS } from 'Shared/constants';
import { signUpDTO } from './DTOs/signUp.dto';
import { IAuthService } from 'Interfaces/IServices/IAuthService';
import { User } from 'src/User/models/user.model';
import { serialize } from 'Shared/Interceptors/serialize.interceptor';
import { getUserDto } from 'src/User/DTOs/getUser.dto';
import { LoginDto } from './DTOs/login.dto';
@Controller('auth')
export class AuthController {
  constructor(
    @Inject(SERVICE_TOKENS.IAuthService)
    private readonly authService: IAuthService,
  ) {}
  @Post('signup')
  @serialize(getUserDto)
  async signUp(@Body() signUpDTO: signUpDTO): Promise<User> {
    return await this.authService.register(signUpDTO);
  }
  @Post('login')
  @serialize()
  async logIn(@Body() loginDto: LoginDto): Promise<string> {
    return await this.authService.login(loginDto);
  }
}
