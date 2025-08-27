import {
  CallHandler,
  ExecutionContext,
  NestInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { Observable, map } from 'rxjs';
import { Code } from 'Shared/constants';
import { ServiceResponse } from 'Shared/models/ServiceResponse.model';
import { UserToken } from 'src/User/models/userToke.model';

export function serialize(dto?: any, groups?: string[]) {
  return UseInterceptors(new SerializeInterceptor(dto));
}

export class SerializeInterceptor implements NestInterceptor {
  constructor(private dto: any) {}
  intercept(context: ExecutionContext, handler: CallHandler): Observable<any> {
    const user: UserToken = context.switchToHttp().getRequest().user?.data;
    return handler.handle().pipe(
      map((data: any) => {
        return {
          code: Code.SUCCESS,
          data: this.dto
            ? plainToInstance(this.dto, data, {
                excludeExtraneousValues: true,
              })
            : data,
        } as ServiceResponse<any>;
      }),
    );
  }
}
