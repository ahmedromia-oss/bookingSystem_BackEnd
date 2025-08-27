import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression, Interval, Timeout } from '@nestjs/schedule';
import { IBookingService } from 'Interfaces/IServices/IBookingService';
import { IMailService } from 'Interfaces/IServices/IMailService';
import { SERVICE_TOKENS } from 'Shared/constants';
import { mailService } from 'src/Mail/mail.service';
import { Between, MoreThan } from 'typeorm';

@Injectable()
export class TasksService {
  constructor(
    @Inject(SERVICE_TOKENS.IMailService)
    private readonly mailService: IMailService,
    @Inject(SERVICE_TOKENS.IBookingService)
    private readonly bookingService: IBookingService,
  ) {}
  // Example: Runs every 5 seconds

  @Cron(CronExpression.EVERY_30_MINUTES)
  async handleCronEveryMinute() {
    const now = new Date();
    const fiftyMinutesLater = new Date(now.getTime() + 50 * 60 * 1000);
    const thirtyMinutesLater = new Date(now.getTime() + 30 * 60 * 1000);

    (
      await this.bookingService.findAll({
        where: {
          timeSlot: {
            startDate: Between(thirtyMinutesLater, fiftyMinutesLater),
          },
        },
        relations: { client: { user: true }, timeSlot: true },
      })
    ).map((book) => {
      try {
        this.mailService.sendMail(book.client.user.email);
      } catch {}
    });
  }

  // Interval example: runs every 10 seconds after app start
}
