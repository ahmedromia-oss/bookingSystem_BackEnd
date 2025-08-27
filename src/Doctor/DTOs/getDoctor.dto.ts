import { Expose, Type } from 'class-transformer';
import { getUserDto } from 'src/User/DTOs/getUser.dto';

export class getDoctorDTO {
  @Expose()
  @Type(() => getUserDto)
  user: getUserDto;
}
