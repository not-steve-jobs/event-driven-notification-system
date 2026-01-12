import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StoreController } from './store.controller';
import { StoreService } from './store.service';
import { StoredData } from '../database/entities/stored-data.entity';
import { FilesystemModule } from '../filesystem/filesystem.module';

@Module({
  imports: [TypeOrmModule.forFeature([StoredData]), FilesystemModule],
  controllers: [StoreController],
  providers: [StoreService],
})
export class StoreModule {}
