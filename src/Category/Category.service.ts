import { IDoctorService } from 'Interfaces/IServices/IDoctorService';
import { BaseService } from 'Shared/Services/BaseService';
import { Inject, Injectable } from '@nestjs/common';
import { IDoctorRepository } from 'Interfaces/IRepositories/IDoctorRepository';
import { REPOSITORY_TOKENS } from 'Shared/constants';
import { Category } from './Category.model';
import { ICategoryService } from 'Interfaces/IServices/ICategoryService';
import { ICategoryRepository } from 'Interfaces/IRepositories/ICategoryRepository';

@Injectable()
export class CategoryService
  extends BaseService<Category>
  implements ICategoryService
{
  constructor(
    @Inject(REPOSITORY_TOKENS.ICategoryRepository)
    private readonly categoryRepository: ICategoryRepository,
  ) {
    super(categoryRepository);
  }
}
