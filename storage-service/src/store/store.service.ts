import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StoredData } from '../database/entities/stored-data.entity';
import { FilesystemService } from '../filesystem/filesystem.service';
import { EventPublisher } from '../messaging/event.publisher';
import { StorageType } from './enums/storage-type.enum';
import { randomUUID } from 'crypto';

@Injectable()
export class StoreService {
  constructor(
    @InjectRepository(StoredData)
    private readonly repo: Repository<StoredData>,
    private readonly fs: FilesystemService,
    private readonly publisher: EventPublisher,
    private readonly logger: Logger,
  ) {}

  async storeInDatabase(payload: string) {
    const entity = this.repo.create({ payload, createdAt: new Date() });
    const saved = await this.repo.save(entity);

    this.logger.log(`Stored in DB: ${saved.id}`);

    await this.publisher.publish(StorageType.DB, saved.id);

    return { id: saved.id };
  }

  async storeInFile(payload: string) {
    const id = randomUUID();
    await this.fs.save(id, payload);

    this.logger.log(`Stored in FILE: ${id}`);

    await this.publisher.publish(StorageType.FILE, id);

    return { id };
  }
}
