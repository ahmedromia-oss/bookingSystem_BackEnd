import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { BucketsService } from './buckets.service';

@Module({
  imports: [],
  controllers: [],
  providers: [
    {
      provide: SERVICE_TOKENS.IBucketService,
      useClass: BucketsService,
    },
  ],
  exports: [
    {
      provide: SERVICE_TOKENS.IBucketService,
      useClass: BucketsService,
    }, // so other modules can use it
  ],
})
export class BucketModule {}
