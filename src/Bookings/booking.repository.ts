import { Injectable } from '@nestjs/common';
import { IUserRepository } from 'Interfaces/IRepositories/IUserRepository';
import { BaseRepository } from 'Shared/Repositories/BaseRepository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IDoctorRepository } from 'Interfaces/IRepositories/IDoctorRepository';
import { IClientRepository } from 'Interfaces/IRepositories/IClientRepository';
import { Booking } from './booking.model';
import { IBookingRepository } from 'Interfaces/IRepositories/IBookingRepository';

@Injectable()
export class BookingRepository
  extends BaseRepository<Booking>
  implements IBookingRepository
{
  constructor(
    @InjectRepository(Booking)
    repository: Repository<Booking>,
  ) {
    super(repository);
  }
}
