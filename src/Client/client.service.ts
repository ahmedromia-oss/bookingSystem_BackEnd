import { IDoctorService } from 'Interfaces/IServices/IDoctorService';
import { BaseService } from 'Shared/Services/BaseService';
import { Inject, Injectable } from '@nestjs/common';
import { REPOSITORY_TOKENS } from 'Shared/constants';
import { Client } from './cleint.model';
import { IClientRepository } from 'Interfaces/IRepositories/IClientRepository';
import { IClientService } from 'Interfaces/IServices/IClientService';

@Injectable()
export class ClientService
  extends BaseService<Client>
  implements IClientService
{
  constructor(
    @Inject(REPOSITORY_TOKENS.IClientRepository)
    private readonly clientRepository: IClientRepository,
  ) {
    super(clientRepository);
  }
}
