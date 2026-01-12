import { Body, Controller, Post } from '@nestjs/common';
import { StoreService } from './store.service';
import { StoreDbDto } from './dto/store-db.dto';
import { StoreFileDto } from './dto/store-file.dto';

@Controller('store')
export class StoreController {
  constructor(private readonly service: StoreService) {}

  @Post('db')
  storeInDb(@Body() dto: StoreDbDto) {
    return this.service.storeInDatabase(dto.payload);
  }

  @Post('file')
  storeInFile(@Body() dto: StoreFileDto) {
    return this.service.storeInFile(dto.payload);
  }
}
