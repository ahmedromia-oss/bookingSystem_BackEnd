import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ITimeSlotService } from 'Interfaces/IServices/ITimeSlotService';
import { SERVICE_TOKENS, UserType } from 'Shared/constants';
import { roles } from 'Shared/Decorators/Role.decorator';
import { AuthGuard } from 'src/Auth/Gaurds/auth.guard';
import { RoleGuard } from 'src/Auth/Gaurds/role.guard';
import { createTimeSlotDto } from './DTOs/createTimeSlot.dto';
import { currentUser } from 'Shared/Decorators/currentUser.decorator';
import { UserToken } from 'src/User/models/userToke.model';
import { serialize } from 'Shared/Interceptors/serialize.interceptor';
import { IServiceService } from 'Interfaces/IServices/IServiceService';
import { GetServiceDto } from 'src/Service/DTOs/getService.dto';
import { getTimeSlotDto } from './DTOs/getTimeSlot.dto';
import { IsNull, Not } from 'typeorm';

@Controller('slot')
export class timeSlotController {
  constructor(
    @Inject(SERVICE_TOKENS.ITimeSlotService)
    private readonly timeSlotService: ITimeSlotService,
    @Inject(SERVICE_TOKENS.IServiceService)
    private readonly IServiceService: IServiceService,
  ) {}

  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.DOCTOR)
  @serialize()
  @Post()
  async addSlot(
    @Body() creatSlot: createTimeSlotDto,
    @currentUser() user: UserToken,
  ) {
    await this.IServiceService.findOne({
      where: { doctorId: user.sub, id: creatSlot.serviceId },
    });
    return await this.timeSlotService.create(creatSlot);
  }

  @serialize(getTimeSlotDto)
  @Get('available/:serviceId')
  async findAvailableSlot(@Param('serviceId') serviceId: string) {
    return await this.timeSlotService.findAll({
      where: { bookingSlotId: IsNull(), serviceId: serviceId },
    });
  }
  @serialize(getTimeSlotDto)
  @Get('doctor/booked')
  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.DOCTOR)
  async getTimeSlots(@currentUser() user: UserToken) {
    return await this.timeSlotService.findAll({
      where: { bookingSlotId: Not(IsNull()), service: { doctorId: user.sub } },
      relations: { booking: { client: true }, service: true },
    });
  }
}
