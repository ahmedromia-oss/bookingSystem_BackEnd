import { Entity, Column, ManyToOne, OneToOne, JoinColumn } from 'typeorm';
import { Service } from '../Service/service.model';
import { BaseEntity } from 'Shared/models/Base.model';
import { Booking } from 'src/Bookings/booking.model';

@Entity()
export class TimeSlot extends BaseEntity {
  
  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @ManyToOne(() => Service, (service) => service.timeSlots, { nullable: false , onDelete:'CASCADE'})
  @JoinColumn({ name: 'serviceId' })
  service: Service;
  @Column({ type: 'uuid' })
  serviceId: string;
  @OneToOne(() => Booking, (booking) => booking.timeSlot, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'bookingSlotId' })
  booking: Booking;
  @Column({ type: 'uuid', nullable: true })
  bookingSlotId: string;
}
