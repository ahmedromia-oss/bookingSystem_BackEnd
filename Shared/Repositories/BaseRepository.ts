import { BadRequestException, NotFoundException } from '@nestjs/common';
import {
  Repository,
  DeepPartial,
  FindOneOptions,
  FindManyOptions,
  FindOptionsWhere,
  EntityManager,
  ObjectLiteral,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

import { Code, ValidationErrors, valuesString } from 'Shared/constants';
import { IBaseRepository } from 'Interfaces/IRepositories/IBaseRepository';
import { BaseEntity } from 'Shared/models/Base.model';

export class BaseRepository<T extends ObjectLiteral & BaseEntity>
  implements IBaseRepository<T>
{
  constructor(protected readonly repository: Repository<T>) {}

  private getRepo(manager?: EntityManager): Repository<T> {
    return manager
      ? manager.getRepository<T>(this.repository.target as any)
      : this.repository;
  }

  public async checkIfExists(
    options: FindManyOptions<T>,
    manager?: EntityManager,
  ): Promise<boolean> {
    return await this.getRepo(manager).exists(options);
  }

  async create(data: DeepPartial<T>, manager?: EntityManager): Promise<T> {
    const entity = this.getRepo(manager).create(data);
    return await this.getRepo(manager).save(entity);
  }

  async findAll(
    options?: FindManyOptions<T>,
    manager?: EntityManager,
  ): Promise<T[]> {
    return await this.getRepo(manager).find({ ...options });
  }

  async findById(
    id: string,
    options?: FindOneOptions<T>,
    manager?: EntityManager,
  ): Promise<T> {
    try {
      const entity = await this.getRepo(manager).findOneOrFail({
        where: { id } as FindOptionsWhere<T>,
        ...options,
      });
      return entity;
    } catch (error) {
      // Only throw NotFoundException for actual "not found" cases
      if (error.name === 'EntityNotFoundError') {
        throw new NotFoundException(`Entity with id ${id} not found`);
      }
      // Re-throw other errors (database connection, etc.)
      throw error;
    }
  }

  async findOne(
    options: FindOneOptions<T>,
    manager?: EntityManager,
  ): Promise<T> {
    try {
      return await this.getRepo(manager).findOneOrFail(options);
    } catch (error) {
      if (error.name === 'EntityNotFoundError') {
        throw new NotFoundException('Entity not found');
      }
      throw error;
    }
  }

  async update(
    options: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    data: QueryDeepPartialEntity<T>,
    manager?: EntityManager,
  ): Promise<string> {
    try {
      const result = await this.getRepo(manager).update(options, data);

      // Check if any rows were actually affected
      if (result.affected === 0) {
        throw new NotFoundException('Entity not found or no changes made');
      }

      return valuesString.UPDATED;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      // Log the actual error for debugging
      console.error('Update error:', error);
      throw new BadRequestException('Failed to update entity');
    }
  }

  async delete(
    options: FindOptionsWhere<T>[] | FindOptionsWhere<T>,
    manager?: EntityManager,
  ): Promise<string> {
    try {
      const result = await this.getRepo(manager).delete(options);

      if (result.affected === 0) {
        throw new NotFoundException('Entity not found');
      }

      return Code.DELETED;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      console.error('Delete error:', error);
      throw new BadRequestException('Failed to delete entity');
    }
  }

  // Additional utility methods
  async findByIdOrNull(
    id: string,
    options?: FindOneOptions<T>,
    manager?: EntityManager,
  ): Promise<T | null> {
    return await this.getRepo(manager).findOne({
      where: { id } as FindOptionsWhere<T>,
      ...options,
    });
  }

  async count(
    options?: FindManyOptions<T>,
    manager?: EntityManager,
  ): Promise<number> {
    return await this.getRepo(manager).count(options);
  }

  // Soft delete using the deletedAt column
  async softDelete(
    options: FindOptionsWhere<T>[] | FindOptionsWhere<T>,
    manager?: EntityManager,
  ): Promise<string> {
    try {
      const result = await this.getRepo(manager).softDelete(options);

      if (result.affected === 0) {
        throw new NotFoundException('Entity not found');
      }

      return Code.DELETED;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      console.error('Soft delete error:', error);
      throw new BadRequestException('Failed to soft delete entity');
    }
  }

  // Restore soft deleted entities
  async restore(
    options: FindOptionsWhere<T>[] | FindOptionsWhere<T>,
    manager?: EntityManager,
  ): Promise<string> {
    try {
      const result = await this.getRepo(manager).restore(options);

      if (result.affected === 0) {
        throw new NotFoundException('Entity not found');
      }

      return 'RESTORED';
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      console.error('Restore error:', error);
      throw new BadRequestException('Failed to restore entity');
    }
  }

  // Create multiple entities at once
  async createMany(
    data: DeepPartial<T>[],
    manager?: EntityManager,
  ): Promise<T[]> {
    const entities = this.getRepo(manager).create(data);
    return await this.getRepo(manager).save(entities);
  }
}
