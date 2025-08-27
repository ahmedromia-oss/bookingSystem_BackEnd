import { IsNotEmpty } from 'class-validator';

export class createTimeSlotDto {
  @IsNotEmpty()
  startDate: Date;
  @IsNotEmpty()
  endDate: Date;
  @IsNotEmpty()
  serviceId: string;
}
