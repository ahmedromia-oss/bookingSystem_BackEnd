import { Module } from '@nestjs/common';
import { SERVICE_TOKENS } from 'Shared/constants';
import { mailService } from './mail.service';

@Module({
  imports: [],
  providers: [{
    provide:SERVICE_TOKENS.IMailService,
    useClass:mailService
  }],
  exports:[{provide:SERVICE_TOKENS.IMailService , useClass:mailService}]
})
export class MailModule {}
