import { Injectable } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { SERVICE_TOKENS, UserType } from 'Shared/constants';

@Injectable()
export class UserFactoryService {
  constructor(private readonly moduleRef: ModuleRef) {}

  getService(userType: UserType) {
    switch (userType) {
      case UserType.USER:
        return this.moduleRef.get(SERVICE_TOKENS.IClientService, {
          strict: false,
        });
      case UserType.DOCTOR:
        return this.moduleRef.get(SERVICE_TOKENS.IDoctorService, {
          strict: false,
        });
    }
  }
}
