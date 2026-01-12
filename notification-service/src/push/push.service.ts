import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class PushService {
  private readonly logger = new Logger(PushService.name);

  async send(id: string): Promise<void> {
    this.logger.log(`Push notification sent for id ${id}`);
  }
}
