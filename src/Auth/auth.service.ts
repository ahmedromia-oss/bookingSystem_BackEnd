import { IAuthService } from 'Interfaces/IServices/IAuthService';
import { User } from 'src/User/models/user.model';
import { LoginDto } from './DTOs/login.dto';
import { signUpDTO } from './DTOs/signUp.dto';
import { BadRequestException, Inject } from '@nestjs/common';
import { Code, SERVICE_TOKENS, UserType } from 'Shared/constants';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserToken } from 'src/User/models/userToke.model';
import { hashSaltPassword } from 'Shared/utils/hashPasswordSalt';
import { scrypt as _scrypt, verify } from 'crypto';
import { promisify } from 'util';
import { IUserService } from 'Interfaces/IServices/IUserService';

export class AuthService implements IAuthService {
  constructor(
    @Inject(SERVICE_TOKENS.IUserService)
    private readonly userService: IUserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}
  async login(login: LoginDto): Promise<string> {
    const user = await this.userService.findOne({
      where: { email: login.email },
    });

    const scrypt = promisify(_scrypt);
    const [salt, Storedhash] = user.password.split('.');
    const hash = (await scrypt(login.password, salt!, 32)) as Buffer;

    if (Storedhash != hash.toString('hex')) {
      throw new BadRequestException({ message: 'Wrong credintials' });
    }

    // Create JWT payload with user info
    const payload: UserToken = {
      sub: user.id,
      type: user.userType,
      Approved: user.isApproved,
    };

    // Generate access token
    const token = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>('secretKey'),
      expiresIn: this.configService.get<string>('AccessExpire'),
    });

    return token;
  }
  async register(signInDto: signUpDTO): Promise<User> {
    if (
      await this.userService.checkIFExists({
        where: { email: signInDto.email },
      })
    ) {
      throw new BadRequestException({ message: Code.EMAIL_USED });
    }

    const hashedPass = await hashSaltPassword(signInDto.password);
    signInDto.password = hashedPass;

    // Convert DTO to User entity and save

    return await this.userService.create(signInDto);
  }
}
