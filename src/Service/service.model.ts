import { BaseEntity } from 'Shared/models/Base.model';
import { Category } from 'src/Category/Category.model';
import { Doctor } from 'src/Doctor/doctor.model';
import { TimeSlot } from 'src/TimeSlots/timeSlot.model';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';

@Entity()
export class Service extends BaseEntity {
  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  price: number;
  @ManyToOne(() => Category, (category) => category.services, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'categoryId' })
  category: Category;
  @Column({ type: 'uuid', nullable: true })
  categoryId: string;

  @Column({ nullable: true, type: 'varchar', length: '255' })
  image?: string;

  // Relations
  @ManyToOne(() => Doctor, (doctor) => doctor.services, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'doctorId' })
  doctor: Doctor;

  @Column({ type: 'uuid' })
  doctorId: string;
  @OneToMany(() => TimeSlot, (timeSlot) => timeSlot.service)
  timeSlots: TimeSlot[];
}
