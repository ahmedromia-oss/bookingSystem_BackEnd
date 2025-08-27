import { Inject, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IMailService } from 'Interfaces/IServices/IMailService';
import { createTransport } from 'nodemailer';

export class mailService implements IMailService {
  constructor(private readonly configService: ConfigService) {}
   sendMail(email: string): boolean {
    const transporter = createTransport({
      service: 'gmail',
      auth: {
        user: this.configService.get<string>('EmailUser'),
        pass: this.configService.get<string>('passwordEmail'), 
      },
    });

    const mailOptions = {
      from: this.configService.get<string>('EmailUser'),
      to: email,
      subject: 'Reminder',
      text:`you have a booked consultation in 30 min`,
    };

    transporter.sendMail(mailOptions, (error) => {
      if (error) {
        throw new NotFoundException();
      }
    });
    return true;
  }
  catch(e) {
    throw new NotFoundException();
  }
}
