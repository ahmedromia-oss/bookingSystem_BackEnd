import { Injectable } from '@nestjs/common';
import { BaseRepository } from 'Shared/Repositories/BaseRepository';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere, Repository } from 'typeorm';
import { Service } from './service.model';
import { IServiceRepository } from 'Interfaces/IRepositories/IServiceRepository';
import { take } from 'rxjs';
import { skip } from 'node:test';

@Injectable()
export class serviceRepository
  extends BaseRepository<Service>
  implements IServiceRepository
{
  constructor(
    @InjectRepository(Service)
    repository: Repository<Service>,
  ) {
    super(repository);
  }
  async advancedSearchServices(options: {
    searchTerm?: string;
    categoryTitle?: string; // Changed from categoryId to categoryTitle
    minPrice?: number;
    maxPrice?: number;
    skip?: number;
    take?: number;
  }): Promise<Service[]> {
    const query = this.repository
      .createQueryBuilder('service') // Add alias 'service'
      .leftJoinAndSelect('service.category', 'category');

    if (options.searchTerm) {
      query.andWhere(
        '(service.title ILIKE :searchTerm OR category.title ILIKE :searchTerm OR service.description ILIKE :searchTerm)',
        { searchTerm: `%${options.searchTerm}%` },
      );
    }

    // Search by category title instead of categoryId
    if (options.categoryTitle) {
      query.andWhere('category.title ILIKE :categoryTitle', {
        categoryTitle: `%${options.categoryTitle}%`,
      });
    }

    if (options.minPrice !== undefined) {
      query.andWhere('service.price >= :minPrice', {
        minPrice: options.minPrice,
      });
    }

    if (options.maxPrice !== undefined) {
      query.andWhere('service.price <= :maxPrice', {
        maxPrice: options.maxPrice,
      });
    }
    query.take(Number(options.take ?? 5));
    query.skip(Number(options.skip ?? 0));

    return await query.getMany(); // Returns Service entities
  }
}
