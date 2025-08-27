import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDataSource } from 'src/dataSource';
import { UserModule } from './User/user.module';
import { ServiceModule } from './Service/service.module';
import { DoctorModule } from './Doctor/doctor.module';
import { ClientModule } from './Client/client.module';
import { CategoryModule } from './Category/Category.module';
import { TimeSlotModule } from './TimeSlots/timeSlot.module';
import { UnitOfWorkModule } from './UnitOfWork/unitOfWork.module';
import { BookingModule } from './Bookings/BookingModule';
import { AuthModule } from './Auth/auth.module';
import { ScheduleModule } from '@nestjs/schedule';
import { TaskModule } from './TaskCronJobs/Task.module';
import { BucketModule } from './Buckets/buckets.module';

@Module({
  imports: [
    BucketModule,
    TaskModule,
    ScheduleModule.forRoot(),
    AuthModule,
    BookingModule,
    UnitOfWorkModule,
    TimeSlotModule,
    ClientModule,
    CategoryModule,
    DoctorModule,
    UserModule,
    ServiceModule,
    TypeOrmModule.forRoot({ ...AppDataSource.options, autoLoadEntities: true }),
    JwtModule.register({ global: true }),
    ConfigModule.forRoot({ isGlobal: true }),
  ],
})
export class AppModule {}
