import { Expose, Transform, Type } from 'class-transformer';
import { Category } from 'src/Category/Category.model';
import { getCategoryDto } from 'src/Category/DTOs/getCategory.dto';
import { Doctor } from 'src/Doctor/doctor.model';
import { getDoctorDTO } from 'src/Doctor/DTOs/getDoctor.dto';
import { getTimeSlotDto } from 'src/TimeSlots/DTOs/getTimeSlot.dto';
import { TimeSlot } from 'src/TimeSlots/timeSlot.model';

export class GetServiceDto {
  @Expose()
  id: string;
  @Expose()
  title: string;

  @Expose()
  description: string;

  @Expose()
  @Transform(({ value }) => value / 100)
  price: number;

  @Expose()
  @Type(() => getCategoryDto)
  category: getCategoryDto;
  @Expose()
  categoryId: string;

  @Expose()
  image?: string;

  // Relations
  @Expose()
  @Type(() => getDoctorDTO)
  doctor: getDoctorDTO;

  @Expose()
  @Type(() => getTimeSlotDto)
  timeSlots: getTimeSlotDto[];
}
