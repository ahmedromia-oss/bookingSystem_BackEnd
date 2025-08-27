import { Inject, Injectable } from '@nestjs/common';
import { BaseService } from 'Shared/Services/BaseService';
import { TimeSlot } from './timeSlot.model';
import { ITimeSlotService } from 'Interfaces/IServices/ITimeSlotService';
import { REPOSITORY_TOKENS } from 'Shared/constants';
import { ITimeSlotRepository } from 'Interfaces/IRepositories/ITimeSlotRepository';

@Injectable()
export class TimeSlotService
  extends BaseService<TimeSlot>
  implements ITimeSlotService
{
  constructor(
    @Inject(REPOSITORY_TOKENS.ITimeSlotRepository)
    private readonly timeSlotRepository: ITimeSlotRepository,
  ) {
    super(timeSlotRepository);
  }
}
