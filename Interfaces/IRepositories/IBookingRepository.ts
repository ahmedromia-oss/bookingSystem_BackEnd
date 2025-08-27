import { Booking } from 'src/Bookings/booking.model';
import { IBaseRepository } from './IBaseRepository';

export interface IBookingRepository extends IBaseRepository<Booking> {}
