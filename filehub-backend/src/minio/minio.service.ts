import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as Minio from 'minio';

@Injectable()
export class MinioService implements OnModuleInit {
  private minioClient: Minio.Client;
  private readonly bucketName: string;

  constructor(private configService: ConfigService) {
    this.minioClient = new Minio.Client({
      endPoint: this.configService.get<string>('MINIO_ENDPOINT') || 'localhost',
      port: parseInt(this.configService.get<string>('MINIO_PORT') || '9000'),
      useSSL: this.configService.get<string>('MINIO_USE_SSL') === 'true',
      accessKey: this.configService.get<string>('MINIO_ACCESS_KEY') || 'minioadmin',
      secretKey: this.configService.get<string>('MINIO_SECRET_KEY') || 'minioadmin',
    });
    this.bucketName = this.configService.get<string>('MINIO_BUCKET_NAME') || 'filehub';
  }

  async onModuleInit() {
    const bucketExists = await this.minioClient.bucketExists(this.bucketName);
    if (!bucketExists) {
      await this.minioClient.makeBucket(this.bucketName);
      console.log(`Bucket "${this.bucketName}" created.`);
    }
  }

  async uploadFile(filename: string, file: Buffer, size: number, mimeType: string) {
    const metaData = {
      'Content-Type': mimeType,
    };
    try {
      await this.minioClient.putObject(this.bucketName, filename, file, size, metaData);
      console.log(`[MinIO] File uploaded successfully: ${filename} (${size} bytes)`);
      return filename;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[MinIO] Upload failed for ${filename}:`, message);
      throw error;
    }
  }

  async listFiles() {
    return new Promise((resolve, reject) => {
      const objectsList: any[] = [];
      const stream = this.minioClient.listObjectsV2(this.bucketName, '', true);
      stream.on('data', (obj) => objectsList.push(obj));
      stream.on('error', (err: Error) => {
        console.error('[MinIO] Error listing files:', err.message);
        reject(err);
      });
      stream.on('end', () => resolve(objectsList));
    });
  }

  async deleteFile(filename: string) {
    try {
      await this.minioClient.removeObject(this.bucketName, filename);
      console.log(`[MinIO] File deleted: ${filename}`);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[MinIO] Delete failed for ${filename}:`, message);
      throw error;
    }
  }

  async getPresignedUrl(filename: string) {
    try {
      const url = await this.minioClient.presignedUrl('GET', this.bucketName, filename, 60);
      return url;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[MinIO] Failed to generate URL for ${filename}:`, message);
      throw error;
    }
  }
}
