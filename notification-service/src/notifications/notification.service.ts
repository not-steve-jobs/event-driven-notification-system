import { Injectable } from '@nestjs/common';
import { StorageEvent } from '../contracts/storage-event.contract';
import { StorageType } from './enums/storage-type.enum';
import { EmailService } from '../email/email.service';
import { PushService } from '../push/push.service';

@Injectable()
export class NotificationService {
  constructor(
    private readonly email: EmailService,
    private readonly push: PushService,
  ) {}

  async handle(event: StorageEvent): Promise<void> {
    if (event.storageType === StorageType.DB) {
      await this.push.send(event.id);
      return;
    }

    if (event.storageType === StorageType.FILE) {
      await this.email.send(event.id);
    }
  }
}
