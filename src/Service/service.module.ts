import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { ServiceService } from './services.service';
import { serviceRepository } from './service.repository';
import { Service } from './service.model';
import { serviceController } from './service.controller';
import { CategoryModule } from 'src/Category/Category.module';
import { BucketModule } from 'src/Buckets/buckets.module';

@Module({
  imports: [TypeOrmModule.forFeature([Service]), CategoryModule , BucketModule],
  controllers: [serviceController],
  providers: [
    {
      provide: SERVICE_TOKENS.IServiceService,
      useClass: ServiceService,
    },
    {
      provide: REPOSITORY_TOKENS.IServiceRepository,
      useClass: serviceRepository,
    },
  ],
  exports: [
    { provide: SERVICE_TOKENS.IServiceService, useClass: ServiceService }, // so other modules can use it
  ],
})
export class ServiceModule {}
