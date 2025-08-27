// buckets.interface.ts
import { FileType } from 'Shared/constants';

export interface IBucketsService {
  saveFile(file: Express.Multer.File, type: FileType): string|null;
  deleteFile(type: FileType, fileName: string): void;
}
