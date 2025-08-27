import { Injectable } from "@nestjs/common";
import { BaseRepository } from "Shared/Repositories/BaseRepository";
import { TimeSlot } from "./timeSlot.model";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ITimeSlotRepository } from "Interfaces/IRepositories/ITimeSlotRepository";


@Injectable()
export class TimeSlotRepository
  extends BaseRepository<TimeSlot>
  implements ITimeSlotRepository
{
  constructor(
    @InjectRepository(TimeSlot)
    repository: Repository<TimeSlot>,
  ) {
    super(repository);
  }
}
