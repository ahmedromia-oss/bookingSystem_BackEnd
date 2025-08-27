import { Booking } from 'src/Bookings/booking.model';
import { IBaseService } from './IBaseService';

export interface IBookingService extends IBaseService<Booking> {
    addBooking(timeSlotId:string , userId:string):Promise<Booking>
    cancelBooking(timeSlotId:string , userId:string):Promise<string>
}
