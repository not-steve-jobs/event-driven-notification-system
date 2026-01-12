import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { rabbitmqConfig } from '../common/config/rabbitmq.config';
import { connect, Channel, Connection, ConsumeMessage } from 'amqplib';
import { NotificationService } from '../notifications/notification.service';
import { RabbitMessage } from './rabbitmq.types';

@Injectable()
export class RabbitMQConsumer implements OnModuleInit {
  private channel!: Channel;
  private connection!: Connection;

  constructor(
    @Inject(rabbitmqConfig.KEY)
    private readonly rabbit: ConfigType<typeof rabbitmqConfig>,
    private readonly notification: NotificationService,
  ) {}

  async onModuleInit(): Promise<void> {
    this.connection = await connect(this.rabbit.url);
    this.channel = await this.connection.createChannel();

    await this.channel.assertExchange(this.rabbit.exchange, 'topic', {
      durable: true,
    });

    await this.channel.assertQueue(this.rabbit.queue, { durable: true });

    await this.channel.bindQueue(
      this.rabbit.queue,
      this.rabbit.exchange,
      'storage.*',
    );

    await this.channel.consume(
      this.rabbit.queue,
      async (msg: ConsumeMessage | null) => {
        if (!msg) return;

        try {
          const data = JSON.parse(msg.content.toString()) as RabbitMessage;

          await this.notification.handle(data);
          this.channel.ack(msg);
        } catch {
          this.channel.nack(msg, false, false);
        }
      },
    );
  }
}
