import { REPOSITORY_TOKENS, SERVICE_TOKENS } from 'Shared/constants';
import { User } from './models/user.model';
import { BaseService } from 'Shared/Services/BaseService';
import { Inject, Injectable } from '@nestjs/common';
import { DeepPartial, EntityManager } from 'typeorm';
import { UserFactoryService } from './user.factory';
import { IUserRepository } from 'Interfaces/IRepositories/IUserRepository';
import { IUserService } from 'Interfaces/IServices/IUserService';
import { IUnitOfWork } from 'Interfaces/IServices/IUnitOfWorkService';

@Injectable()
export class UserService extends BaseService<User> implements IUserService {
  constructor(
    @Inject(REPOSITORY_TOKENS.IUserRepository)
    private readonly userRepository: IUserRepository,
    private readonly userFactory: UserFactoryService,
    @Inject(SERVICE_TOKENS.IUnitOfWork) private readonly uow: IUnitOfWork,
  ) {
    super(userRepository);
  }

  override async create(
    data: DeepPartial<User>,
    manager?: EntityManager,
  ): Promise<User> {
    if (manager) {
      if (manager) {
        const user = await this.userRepository.create(data, manager);
        const service =await this.userFactory.getService(data.userType!);
        await service!.create({ id: user.id }, manager);
        return user;
      }
    }
    return await this.uow.execute(async (manager: EntityManager) => {
      const user = await this.userRepository.create(data, manager);
      const service =await this.userFactory.getService(data.userType!);
      await service!.create({ id: user.id }, manager);
      return user;
    });
  }
}
