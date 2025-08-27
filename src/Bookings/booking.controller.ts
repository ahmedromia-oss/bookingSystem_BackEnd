import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  Inject,
  NotFoundException,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { privateDecrypt } from 'crypto';
import { IBookingService } from 'Interfaces/IServices/IBookingService';
import { ITimeSlotService } from 'Interfaces/IServices/ITimeSlotService';
import { SERVICE_TOKENS, UserType } from 'Shared/constants';
import { currentUser } from 'Shared/Decorators/currentUser.decorator';
import { roles } from 'Shared/Decorators/Role.decorator';
import { AuthGuard } from 'src/Auth/Gaurds/auth.guard';
import { RoleGuard } from 'src/Auth/Gaurds/role.guard';
import { UserToken } from 'src/User/models/userToke.model';
import { getBookingDto } from './DTOs/getBooking.dto';
import { serialize } from 'Shared/Interceptors/serialize.interceptor';

@Controller('book')
export class BookingController {
  constructor(
    @Inject(SERVICE_TOKENS.IBookingService)
    private readonly bookingService: IBookingService,
  ) {}
  @Post(':timeSlotId')
  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.USER)
  @serialize()
  async BookTime(
    @Param('timeSlotId') timeSlotId: string,
    @currentUser() user: UserToken,
  ) {
    return await this.bookingService.addBooking(timeSlotId, user.sub);
  }
  @serialize()
  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.USER)
  @Delete(':timeSlotId')
  async cancelBookings(
    @currentUser() user: UserToken,
    @Param('timeSlotId') timeSlotId: string,
  ) {
    return await this.bookingService.cancelBooking(timeSlotId, user.sub);
  }
  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.USER)
  @Get()
  @serialize(getBookingDto)
  async getBookings(@currentUser() user: UserToken) {
    return await this.bookingService.findAll({
      where: {
        clientId: user.sub,
      },
      relations: { timeSlot: { service: true } },
    });
  }
}
