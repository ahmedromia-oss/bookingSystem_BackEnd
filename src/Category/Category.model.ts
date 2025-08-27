import { BaseEntity } from 'Shared/models/Base.model';
import { Service } from 'src/Service/service.model';
import { Column, Entity, OneToMany } from 'typeorm';
@Entity()
export class Category extends BaseEntity {
  @Column({ type: 'varchar', length: 100 })
  title: string;
  @OneToMany(() => Service, (service) => service.doctor)
  services: Service[];
}
