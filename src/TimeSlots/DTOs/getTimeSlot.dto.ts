import { Expose, Type } from 'class-transformer';
import { GetServiceDto } from 'src/Service/DTOs/getService.dto';

export class getTimeSlotDto {
  @Expose()
  id: string;
  @Expose()
  startDate: Date;
  @Expose()
  endDate: Date;
  @Expose()
  @Type(() => GetServiceDto)
  service: GetServiceDto;
}
