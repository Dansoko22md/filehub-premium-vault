import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    const fileName = await this.filesService.upload(file);
    return { fileName };
  }

  @Get()
  async listFiles() {
    return await this.filesService.findAll();
  }

  @Get('*name')
  async getDownloadUrl(@Param('name') name: string) {
    console.log('Backend: Getting URL for:', name);
    const decodedName = decodeURIComponent(name);
    const url = await this.filesService.getDownloadUrl(decodedName);
    return { url };
  }

  @Delete('*name')
  async deleteFile(@Param('name') name: string) {
    const decodedName = decodeURIComponent(name);
    await this.filesService.remove(decodedName);
    return { message: 'File deleted successfully' };
  }
}
