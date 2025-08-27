import { Module } from '@nestjs/common';
import { BookingModule } from 'src/Bookings/BookingModule';
import { MailModule } from 'src/Mail/Mail.module';

@Module({
  imports: [BookingModule , MailModule],
  providers: [],
})
export class TaskModule {}
