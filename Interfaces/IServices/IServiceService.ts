import { Service } from 'src/Service/service.model';
import { IBaseService } from './IBaseService';

export interface IServiceService extends IBaseService<Service> {
  advancedSearchServices(options: {
    searchTerm?: string;
    categoryTitle?: string; // Changed from categoryId to categoryTitle
    minPrice?: number;
    maxPrice?: number;
    take?:number
    skip?:number
  }): Promise<Service[]>;
}
