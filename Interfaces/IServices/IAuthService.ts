
import { LoginDto } from 'src/Auth/DTOs/login.dto';
import { signUpDTO } from 'src/Auth/DTOs/signUp.dto';
import { User } from 'src/User/models/user.model';

export interface IAuthService {
  login(login: LoginDto): Promise<string>;
  register(signInDto: signUpDTO): Promise<User>;
}
