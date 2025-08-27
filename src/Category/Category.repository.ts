import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'Interfaces/IRepositories/IUserRepository';
import { BaseRepository } from 'Shared/Repositories/BaseRepository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IDoctorRepository } from 'Interfaces/IRepositories/IDoctorRepository';
import { Category } from './Category.model';
import { ICategoryRepository } from 'Interfaces/IRepositories/ICategoryRepository';

@Injectable()
export class CategoryRepository
  extends BaseRepository<Category>
  implements ICategoryRepository
{
  constructor(
    @InjectRepository(Category)
    repository: Repository<Category>,
  ) {
    super(repository);
  }
}
