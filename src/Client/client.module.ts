import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './cleint.model';
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { ClientService } from './client.service';
import { ClientRepository } from './client.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Client])],
  providers: [
    {
      provide: SERVICE_TOKENS.IClientService,
      useClass: ClientService,
    },
    {
      provide: REPOSITORY_TOKENS.IClientRepository,
      useClass: ClientRepository,
    },
  ],
  exports: [
    { provide: SERVICE_TOKENS.IClientService, useClass: ClientService }, // so other modules can use it
  ],
})
export class ClientModule {}
