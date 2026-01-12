import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { rabbitmqConfig } from '../common/config/rabbitmq.config';
import * as amqp from 'amqplib';
import { StorageType } from '../store/enums/storage-type.enum';

@Injectable()
export class EventPublisher implements OnModuleInit {
  private channel!: amqp.Channel;

  constructor(
    @Inject(rabbitmqConfig.KEY)
    private readonly rabbit: ConfigType<typeof rabbitmqConfig>,
  ) {}

  async onModuleInit(): Promise<void> {
    const connection = await amqp.connect(this.rabbit.url);
    this.channel = await connection.createChannel();
    await this.channel.assertExchange(this.rabbit.exchange, 'topic', {
      durable: true,
    });
  }

  async publish(type: StorageType, id: string): Promise<void> {
    this.channel.publish(
      this.rabbit.exchange,
      `storage.${type.toLowerCase()}`,
      Buffer.from(
        JSON.stringify({
          event: 'DATA_STORED',
          storageType: type,
          id,
          timestamp: new Date().toISOString(),
        }),
      ),
    );
  }
}
