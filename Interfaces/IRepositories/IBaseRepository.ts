import type {
  DeepPartial,
  FindOneOptions,
  FindManyOptions,
  FindOptionsWhere,
  EntityManager,
  ObjectLiteral,
} from 'typeorm';
import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity.js';

// Base entity interface to ensure type safety for id-based operations


export interface IBaseRepository<T extends ObjectLiteral> {
  // Fixed method name (was checkIFExists)
  checkIfExists(options: FindManyOptions<T>, manager?: EntityManager): Promise<boolean>;

  create(data: DeepPartial<T>, manager?: EntityManager): Promise<T>;

  findAll(options?: FindManyOptions<T>, manager?: EntityManager): Promise<T[]>;

  // More type-safe version - if you want to enforce IBaseEntity constraint:
  // findById<E extends T & IBaseEntity>(
  //   id: string,
  //   options?: FindOneOptions<E>,
  //   manager?: EntityManager,
  // ): Promise<E>;
  
  // Or keep it flexible as you have it:
  findById(
    id: string,
    options?: FindOneOptions<T>,
    manager?: EntityManager,
  ): Promise<T>;

  findOne(options: FindOneOptions<T>, manager?: EntityManager): Promise<T>;

  update(
    options: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    data: QueryDeepPartialEntity<T>,
    manager?: EntityManager,
  ): Promise<string>;

  delete(
    options: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    manager?: EntityManager,
  ): Promise<string>;

  // Additional useful methods you might want to add:
  
  /**
   * Find by ID but return null instead of throwing if not found
   */
  findByIdOrNull?(
    id: string,
    options?: FindOneOptions<T>,
    manager?: EntityManager,
  ): Promise<T | null>;

  /**
   * Count entities matching the criteria
   */
  count?(options?: FindManyOptions<T>, manager?: EntityManager): Promise<number>;

  /**
   * Soft delete (if your entities support it)
   */
  softDelete?(
    options: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    manager?: EntityManager,
  ): Promise<string>;

  /**
   * Create multiple entities at once
   */
  createMany?(data: DeepPartial<T>[], manager?: EntityManager): Promise<T[]>;

  /**
   * Update and return the updated entity
   */
  updateAndReturn?(
    options: FindOptionsWhere<T> | FindOptionsWhere<T>[],
    data: QueryDeepPartialEntity<T>,
    manager?: EntityManager,
  ): Promise<T>;
}