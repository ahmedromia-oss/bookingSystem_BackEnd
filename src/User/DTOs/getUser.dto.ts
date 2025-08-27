import { Expose } from 'class-transformer';
import { UserType } from 'Shared/constants';
import { BaseEntity } from 'Shared/models/Base.model';
import { Entity, Column } from 'typeorm';

export class getUserDto {
  @Expose()
  id:string
  @Expose()
  username: string;
  @Expose()
  email: string;

  @Expose()
  userType: UserType;
  @Expose()
  isApproved: boolean;
}
