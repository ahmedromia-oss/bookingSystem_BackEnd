import { Service } from 'src/Service/service.model';
import { IBaseRepository } from './IBaseRepository';

export interface IServiceRepository extends IBaseRepository<Service> {
  advancedSearchServices(options: {
    searchTerm?: string;
    categoryTitle?: string;
    minPrice?: number;
    maxPrice?: number;
    take?:number,
    skip?:number
  }): Promise<Service[]>;
}
