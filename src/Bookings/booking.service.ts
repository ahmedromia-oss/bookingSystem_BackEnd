import { IDoctorService } from 'Interfaces/IServices/IDoctorService';
import { BaseService } from 'Shared/Services/BaseService';
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { IClientRepository } from 'Interfaces/IRepositories/IClientRepository';
import { IClientService } from 'Interfaces/IServices/IClientService';
import { Booking } from './booking.model';
import { IBookingService } from 'Interfaces/IServices/IBookingService';
import { IBookingRepository } from 'Interfaces/IRepositories/IBookingRepository';
import { IUnitOfWork } from 'Interfaces/IServices/IUnitOfWorkService';
import { EntityManager } from 'typeorm';
import { ITimeSlotService } from 'Interfaces/IServices/ITimeSlotService';

@Injectable()
export class BookingService
  extends BaseService<Booking>
  implements IBookingService
{
  constructor(
    @Inject(REPOSITORY_TOKENS.IBookingRepository)
    private readonly bookingRepository: IBookingRepository,
    @Inject(SERVICE_TOKENS.IUnitOfWork)
    private readonly unitOfWork: IUnitOfWork,
    @Inject(SERVICE_TOKENS.ITimeSlotService)
    private readonly slotService: ITimeSlotService,
  ) {
    super(bookingRepository);
  }
  async addBooking(timeSlotId: string, userId: string): Promise<Booking> {
    try {
      return await this.unitOfWork.execute(async (manager: EntityManager) => {
        await this.slotService.findOne(
          { where: { id: timeSlotId }, lock: { mode: 'pessimistic_write' } },
          manager,
        );

        const booking = await this.bookingRepository.create(
          {
            timeSlotId: timeSlotId,
            clientId: userId,
          },
          manager,
        );
        await this.slotService.update(
          { id: timeSlotId },
          { bookingSlotId: booking.id },
          manager,
        );
        return booking;
      });
    } catch (e) {
      if (e instanceof NotFoundException) {
        throw e;
      } else {
        throw new BadRequestException('Already Boooked');
      }
    }
  }
  async cancelBooking(timeSlotId: string, userId: string): Promise<string> {
    return await this.unitOfWork.execute(async (manager: EntityManager) => {
      return await this.bookingRepository.delete(
        { timeSlotId: timeSlotId, clientId: userId },
        manager,
      );
    });
  }
}
