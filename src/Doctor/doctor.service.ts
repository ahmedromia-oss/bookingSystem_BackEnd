import { IDoctorService } from 'Interfaces/IServices/IDoctorService';
import { BaseService } from 'Shared/Services/BaseService';
import { Doctor } from './doctor.model';
import { Inject, Injectable } from '@nestjs/common';
import { IDoctorRepository } from 'Interfaces/IRepositories/IDoctorRepository';
import { REPOSITORY_TOKENS } from 'Shared/constants';

@Injectable()
export class DoctorService
  extends BaseService<Doctor>
  implements IDoctorService
{
  constructor(
    @Inject(REPOSITORY_TOKENS.IDoctorRepository)
    private readonly doctorRepository: IDoctorRepository,
  ) {
    super(doctorRepository);
  }
}
