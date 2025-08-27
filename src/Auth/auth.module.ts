import { forwardRef, Module } from '@nestjs/common';

import { UserModule } from 'src/User/user.module';

import { AuthService } from './auth.service';
import { SERVICE_TOKENS } from 'Shared/constants';
import { AuthController } from './auth.controller';

@Module({
  imports: [UserModule],
  controllers: [AuthController],
  providers: [
    {
      provide: SERVICE_TOKENS.IAuthService,
      useClass: AuthService,
    },
  ],
  exports: [
    {
      provide: SERVICE_TOKENS.IAuthService,
      useClass: AuthService,
    },
  ],
})
export class AuthModule {}
