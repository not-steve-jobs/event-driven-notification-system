import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { rabbitmqConfig } from './common/config/rabbitmq.config';
import { emailConfig } from './common/config/email.config';
import { RabbitMQModule } from './messaging/rabbitmq.module';
import { NotificationModule } from './notifications/notification.module';
import { EmailModule } from './email/email.module';
import { PushModule } from './push/push.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [rabbitmqConfig, emailConfig],
    }),
    RabbitMQModule,
    NotificationModule,
    EmailModule,
    PushModule,
  ],
})
export class AppModule {}
