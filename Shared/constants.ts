export const enum Code {
  NO_CHANGED_VALUES = 'NO_CHANGED_VALUES',
  DELETED = 'DELETED',
  UN_AUTORIZED = 'UN_AUTHORIZED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  BAD_INPUT = 'BAD_INPUT',
  SUCCESS = 'SUCCESS',
  SMTH_WITH_DB = 'SMTH_WITH_DB',
  EMAIL_USED = 'EMAIL_USED',
}

export const enum valuesString {
  UPDATED = 'UPDATED',
}

export enum UserType {
  USER = 'USER',
  DOCTOR = 'DOCTOR',
}

export const enum ValidationErrors {
  NO_CHANGED_VALUES = 'NO_CHANGED_VALUES',
}

export enum REPOSITORY_TOKENS {
  ITimeSlotRepository = 'ITimeRepository',
  ICategoryRepository = 'ICategoryRepository',
  IServiceRepository = 'IServiceRepository',
  IDoctorRepository = 'IDoctorRepository',
  IUserRepository = 'IUserRepository',
  IClientRepository = 'IClientRepository',
  IBookingRepository = 'IBookingRepository',
}
export enum SERVICE_TOKENS {
  IBucketService = 'IBucketService',
  IMailService = 'IMailService',
  ITimeSlotService = 'ITimeSlotService',
  ICategoryService = 'ICategoryService',
  IAuthService = 'IAuthService',
  IServiceService = 'IServiceService',
  IUnitOfWork = 'IUnitOfWork',
  IDoctorService = 'IDoctorService',
  IClientService = 'IClientService',
  IUserService = 'IUserService',
  IBookingService = 'IBookingService',
}
export enum FileType {
  IMAGE = 'IMAGE',
}
