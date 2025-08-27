import { Exclude, Expose, Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';
export class LoginDto {
  @IsNotEmpty()
  @Transform(({ value }) => value?.toLowerCase())
  @Expose()
  email: string;
  @IsNotEmpty()
  @Expose()
  password: string;
}
