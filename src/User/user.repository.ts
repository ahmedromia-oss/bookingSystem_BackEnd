import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'Interfaces/IRepositories/IUserRepository';
import { BaseRepository } from 'Shared/Repositories/BaseRepository';
import { User } from './models/user.model';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UserRepository
  extends BaseRepository<User>
  implements IUserRepository
{
  constructor(
    @InjectRepository(User)
    repository: Repository<User>,
  ) {
    super(repository);
  }
}
