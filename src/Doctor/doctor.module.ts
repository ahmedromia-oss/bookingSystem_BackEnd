import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from './doctor.model';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { DoctorService } from './doctor.service';
import { DocotrRepository } from './doctor.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Doctor])],
  providers: [
    {
      provide: SERVICE_TOKENS.IDoctorService,
      useClass: DoctorService,
    },
    {
      provide: REPOSITORY_TOKENS.IDoctorRepository,
      useClass: DocotrRepository,
    },
  ],
  exports: [
    { provide: SERVICE_TOKENS.IDoctorService, useClass: DoctorService }, // so other modules can use it
  ],
})
export class DoctorModule {}
