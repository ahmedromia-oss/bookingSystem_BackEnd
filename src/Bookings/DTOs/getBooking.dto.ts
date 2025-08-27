import { Expose, Type } from 'class-transformer';
import { getTimeSlotDto } from 'src/TimeSlots/DTOs/getTimeSlot.dto';

export class getBookingDto {
  @Expose()
  id: string;
  @Expose()
  @Type(()=>getTimeSlotDto)
  timeSlot: getTimeSlotDto;
}
