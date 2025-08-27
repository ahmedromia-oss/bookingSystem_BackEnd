import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'Interfaces/IRepositories/IUserRepository';
import { BaseRepository } from 'Shared/Repositories/BaseRepository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IDoctorRepository } from 'Interfaces/IRepositories/IDoctorRepository';
import { Client } from './cleint.model';
import { IClientRepository } from 'Interfaces/IRepositories/IClientRepository';

@Injectable()
export class ClientRepository
  extends BaseRepository<Client>
  implements IClientRepository
{
  constructor(
    @InjectRepository(Client)
    repository: Repository<Client>,
  ) {
    super(repository);
  }
}
