import { UserType } from 'Shared/constants';
import { BaseEntity } from 'Shared/models/Base.model';
import { Entity, Column } from 'typeorm';

@Entity()
export class User extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  username: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar', length: 85 })
  password: string;

  @Column({
    type: 'enum',
    enum: UserType,
  })
  userType: UserType;

  @Column({ type: 'bool', default: true })
  isApproved: boolean;
}
