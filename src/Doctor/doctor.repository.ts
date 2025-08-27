import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'Interfaces/IRepositories/IUserRepository';
import { BaseRepository } from 'Shared/Repositories/BaseRepository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './doctor.model';
import { IDoctorRepository } from 'Interfaces/IRepositories/IDoctorRepository';

@Injectable()
export class DocotrRepository
  extends BaseRepository<Doctor>
  implements IDoctorRepository
{
  constructor(
    @InjectRepository(Doctor)
    repository: Repository<Doctor>,
  ) {
    super(repository);
  }
}
