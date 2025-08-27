import { Doctor } from 'src/Doctor/doctor.model';
import { IBaseRepository } from './IBaseRepository';

export interface IDoctorRepository extends IBaseRepository<Doctor> {}
