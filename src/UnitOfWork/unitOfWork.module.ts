import { Global, Module } from '@nestjs/common';
import { SERVICE_TOKENS } from 'Shared/constants';
import { UnitOfWork } from './unitOfWork.service';

@Global()
@Module({
  providers: [
    {
      provide: SERVICE_TOKENS.IUnitOfWork,
      useClass: UnitOfWork,
    },
  ],
  exports: [
    {
      provide: SERVICE_TOKENS.IUnitOfWork,
      useClass: UnitOfWork,
    },
  ],
})
export class UnitOfWorkModule {}
