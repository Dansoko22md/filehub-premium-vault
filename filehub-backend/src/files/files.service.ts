import { Injectable } from '@nestjs/common';
import { MinioService } from '../minio/minio.service';

@Injectable()
export class FilesService {
  constructor(private minioService: MinioService) {}

  async upload(file: Express.Multer.File, userId: string = 'default') {
    const fileName = `dansoko/${userId}/${file.originalname}`;
    return await this.minioService.uploadFile(
      fileName,
      file.buffer,
      file.size,
      file.mimetype,
    );
  }

  async findAll() {
    return await this.minioService.listFiles();
  }

  async remove(fileName: string) {
    return await this.minioService.deleteFile(fileName);
  }

  async getDownloadUrl(fileName: string) {
    return await this.minioService.getPresignedUrl(fileName);
  }
}
