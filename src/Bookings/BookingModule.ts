import { Module } from '@nestjs/common';
import { Booking } from './booking.model';
import { TypeOrmModule } from '@nestjs/typeorm';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { BookingService } from './booking.service';
import { BookingRepository } from './booking.repository';
import { BookingController } from './booking.controller';
import { TimeSlotService } from 'src/TimeSlots/timeSlot.service';
import { TimeSlotModule } from 'src/TimeSlots/timeSlot.module';

@Module({
  imports: [TypeOrmModule.forFeature([Booking]), TimeSlotModule],
  controllers: [BookingController],
  providers: [
    {
      provide: SERVICE_TOKENS.IBookingService,
      useClass: BookingService,
    },
    {
      provide: REPOSITORY_TOKENS.IBookingRepository,
      useClass: BookingRepository,
    },
  ],
  exports: [
    { provide: SERVICE_TOKENS.IBookingService, useClass: BookingService }, // so other modules can use it
  ],
})
export class BookingModule {}
