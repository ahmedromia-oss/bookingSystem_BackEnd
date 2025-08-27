import { User } from 'src/User/models/user.model';
import { IBaseService } from './IBaseService';

export interface IUserService extends IBaseService<User> {}
