import { Module } from '@nestjs/common';
import { TimeSlot } from './timeSlot.model';
import { TypeOrmModule } from '@nestjs/typeorm';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { TimeSlotService } from './timeSlot.service';
import { TimeSlotRepository } from './timeSlot.repository';
import { timeSlotController } from './timeSlot.controller';
import { ServiceModule } from 'src/Service/service.module';

@Module({
  imports: [TypeOrmModule.forFeature([TimeSlot]), ServiceModule],
  providers: [
    {
      provide: SERVICE_TOKENS.ITimeSlotService,
      useClass: TimeSlotService,
    },
    {
      provide: REPOSITORY_TOKENS.ITimeSlotRepository,
      useClass: TimeSlotRepository,
    },
  ],
  controllers: [timeSlotController],
  exports: [
    { provide: SERVICE_TOKENS.ITimeSlotService, useClass: TimeSlotRepository }, // so other modules can use it
  ],
})
export class TimeSlotModule {}
