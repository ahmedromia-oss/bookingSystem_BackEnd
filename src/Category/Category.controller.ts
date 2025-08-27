import { Controller, Get, Inject } from '@nestjs/common';
import { ICategoryService } from 'Interfaces/IServices/ICategoryService';
import { SERVICE_TOKENS } from 'Shared/constants';
import { serialize } from 'Shared/Interceptors/serialize.interceptor';
import { getCategoryDto } from './DTOs/getCategory.dto';

@Controller('category')
export class CategoryController {
  constructor(
    @Inject(SERVICE_TOKENS.ICategoryService)
    private readonly categoryService: ICategoryService,
  ) {}

  @serialize(getCategoryDto)
  @Get()
  async getCategories() {
    return await this.categoryService.findAll();
  }
}
