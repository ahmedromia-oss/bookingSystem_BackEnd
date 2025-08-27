import { IDoctorService } from 'Interfaces/IServices/IDoctorService';
import { BaseService } from 'Shared/Services/BaseService';
import { Inject, Injectable } from '@nestjs/common';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { IServiceService } from 'Interfaces/IServices/IServiceService';
import { Service } from './service.model';
import { IServiceRepository } from 'Interfaces/IRepositories/IServiceRepository';
import { DeepPartial, EntityManager } from 'typeorm';
import { ICategoryService } from 'Interfaces/IServices/ICategoryService';
import { skip } from 'node:test';
import { table } from 'console';
import { take } from 'rxjs';

@Injectable()
export class ServiceService
  extends BaseService<Service>
  implements IServiceService
{
  constructor(
    @Inject(SERVICE_TOKENS.ICategoryService)
    private readonly categoryService: ICategoryService,
    @Inject(REPOSITORY_TOKENS.IServiceRepository)
    private readonly serviceRepository: IServiceRepository,
  ) {
    super(serviceRepository);
  }
  async advancedSearchServices(options: {
    searchTerm?: string;
    categoryTitle?: string;
    minPrice?: number;
    maxPrice?: number;
    skip?:number
    take?:number
  }): Promise<Service[]> {
    return await this.serviceRepository.advancedSearchServices(options);
  }
  override async create(
    data: DeepPartial<Service>,
    manager?: EntityManager,
  ): Promise<Service> {
    await this.categoryService.findOne({ where: { id: data.categoryId } });
    return super.create(data, manager);
  }
}
