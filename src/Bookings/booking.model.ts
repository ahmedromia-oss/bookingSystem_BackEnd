import { BaseEntity } from 'Shared/models/Base.model';
import { Client } from 'src/Client/cleint.model';
import { TimeSlot } from 'src/TimeSlots/timeSlot.model';
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToOne,
  JoinColumn,
  Column,
} from 'typeorm';

@Entity()
export class Booking extends BaseEntity {
  @ManyToOne(() => Client, (client) => client.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'clientId' })
  client: Client;
  @Column({ type: 'uuid' })
  clientId: string;

  @OneToOne(() => TimeSlot, (timeSlot) => timeSlot.booking, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'timeSlotId' })
  timeSlot: TimeSlot;
  @Column({ type: 'uuid', unique: true })
  timeSlotId: string;
}
