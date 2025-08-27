import { TypeOrmModule } from "@nestjs/typeorm";
import { UserFactoryService } from "./user.factory";
import { Module } from "@nestjs/common";
import { User } from "./models/user.model";
import { REPOSITORY_TOKENS, SERVICE_TOKENS } from "Shared/constants";
import { UserService } from "./user.service";
import { UserRepository } from "./user.repository";
import { ClientModule } from "src/Client/client.module";
import { DoctorModule } from "src/Doctor/doctor.module";
import { UserController } from "./user.controller";

@Module({
  imports: [TypeOrmModule.forFeature([User]) , ClientModule , DoctorModule],
  controllers:[UserController],
  providers: [
   UserFactoryService,
    {
      provide: SERVICE_TOKENS.IUserService, 
      useClass: UserService, 
    },
    {
      provide: REPOSITORY_TOKENS.IUserRepository,
      useClass: UserRepository,
    },
   
  ],
  exports: [
    { provide: SERVICE_TOKENS.IUserService, useClass: UserService }, // so other modules can use it
  ],
})
export class UserModule {}