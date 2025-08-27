import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateServiceDTO {
  @IsOptional()
  title: string;
  @IsOptional()
  description: string;
  @IsNumber()
  @IsInt()
  @IsOptional()
  price: number;
  @IsOptional()
  image:string

}
