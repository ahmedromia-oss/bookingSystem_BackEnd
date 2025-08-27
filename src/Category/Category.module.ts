import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { Category } from './Category.model';
import { CategoryService } from './Category.service';
import { CategoryRepository } from './Category.repository';
import { CategoryController } from './Category.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  controllers:[CategoryController],
  providers: [
    {
      provide: SERVICE_TOKENS.ICategoryService,
      useClass: CategoryService,
    },
    {
      provide: REPOSITORY_TOKENS.ICategoryRepository,
      useClass: CategoryRepository,
    },
  ],
  exports: [
    { provide: SERVICE_TOKENS.ICategoryService, useClass: CategoryService }, // so other modules can use it
  ],
})
export class CategoryModule {}
