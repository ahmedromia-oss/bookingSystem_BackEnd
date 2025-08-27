import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  ForbiddenException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { response, Response } from 'express';
import { Code } from 'Shared/constants';
import { ServiceResponse } from 'Shared/models/ServiceResponse.model';
import { QueryFailedError } from 'typeorm';

@Catch()
export class ResponseExceptionFilter implements ExceptionFilter {
  constructor() {}

  catch(exception: any, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const req = context.getRequest<Request>();
    try {
      var obj = {};

      exception['response']['message'].map((e) => {
        obj[e['property']] = Object.values(e['constraints'])[0];
      });

      const errorResponse = {
        code: Code.BAD_INPUT,
        Errors: obj,
      } as ServiceResponse<Object>;
      return response.status(400).json(errorResponse);
    } catch {
      if (exception instanceof QueryFailedError) {
        return response.status(400).json({ code: Code.SMTH_WITH_DB });
      }
    }
    if (exception instanceof NotFoundException) {
      return response.status(404).json({ code: Code.NOT_FOUND });
    }
    if (exception instanceof ForbiddenException) {
      return response.status(403).json(() => {
        return response.status(403).json({ Code: Code.FORBIDDEN });
      });
    }
    if (exception instanceof UnauthorizedException) {
      return response.status(401).json({ Code: Code.UN_AUTORIZED });
    }
    return response.status(400).json({
      code: Code.BAD_INPUT,
      Errors: exception.message,
    });
  }
}
