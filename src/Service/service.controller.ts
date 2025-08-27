import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { IServiceService } from 'Interfaces/IServices/IServiceService';
import { FileType, SERVICE_TOKENS, UserType } from 'Shared/constants';
import { createServiceDTO } from './DTOs/createService.dto';
import { UpdateServiceDTO } from './DTOs/updateService.dto';
import { currentUser } from 'Shared/Decorators/currentUser.decorator';
import { UserToken } from 'src/User/models/userToke.model';
import { serialize } from 'Shared/Interceptors/serialize.interceptor';
import { GetServiceDto } from './DTOs/getService.dto';
import { get } from 'http';
import { AuthGuard } from 'src/Auth/Gaurds/auth.guard';
import { RoleGuard } from 'src/Auth/Gaurds/role.guard';
import { roles } from 'Shared/Decorators/Role.decorator';
import { IsNull } from 'typeorm';
import { FileInterceptor } from '@nestjs/platform-express';
import { IBucketsService } from 'Interfaces/IServices/IBucketService';

@Controller('service')
export class serviceController {
  constructor(
    @Inject(SERVICE_TOKENS.IServiceService)
    private readonly serviceService: IServiceService,
    @Inject(SERVICE_TOKENS.IBucketService)
    private readonly bucketService: IBucketsService,
  ) {}
  @serialize(GetServiceDto)
  @Post()
  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.DOCTOR)
  @UseInterceptors(FileInterceptor('serviceImage'))
  async create(
    @Body() createServiceDTO: createServiceDTO,
    @currentUser() user: UserToken,
    @UploadedFile() serviceImage?: Express.Multer.File,
  ) {
    if (serviceImage) {
      const image = this.bucketService.saveFile(serviceImage, FileType.IMAGE);
      if (image) {
        createServiceDTO.image = image;
      }
    }
    return await this.serviceService.create({
      ...createServiceDTO,
      doctorId: user.sub,
    });
  }
  @serialize()
  @Patch(':id')
  @UseGuards(AuthGuard, RoleGuard)
  @UseInterceptors(FileInterceptor('serviceImage'))
  @roles(UserType.DOCTOR)
  async update(
    @Body() UpdateServiceDTO: UpdateServiceDTO,
    @currentUser() user: UserToken,
    @Param('id') id: string,
    @UploadedFile() serviceImage?: Express.Multer.File,
  ) {
    if (serviceImage) {
      const image = this.bucketService.saveFile(serviceImage, FileType.IMAGE);
      if (image) {
        UpdateServiceDTO.image = image;
      }
    }
    return await this.serviceService.update(
      { id: id, doctorId: user.sub },
      UpdateServiceDTO,
    );
  }
  @serialize(GetServiceDto)
  @Get(':id')
  async findById(@Param('id') id: string) {
    return await this.serviceService.findById(id);
  }

  @serialize(GetServiceDto)
  @Get()
  async getServices(
    @Query('searchTerm') searchTerm: string,
    @Query('categoryTitle') categoryTitle: string,
    @Query('minPrice') minPrice: number,
    @Query('maxPrice') maxPrice: number,
    @Query('skip') skip: number,
    @Query('take') take: number,
  ) {
    return await this.serviceService.advancedSearchServices({
      searchTerm,
      categoryTitle,
      maxPrice,
      minPrice,
      take: Number(take ?? 5),
      skip: Number(skip ?? 0),
    });
  }
  @serialize()
  @Delete(':id')
  @UseGuards(AuthGuard, RoleGuard)
  @roles(UserType.DOCTOR)
  async delete(@Param('id') id: string, @currentUser() user: UserToken) {
    return await this.serviceService.delete({ id: id, doctorId: user.sub });
  }
}
