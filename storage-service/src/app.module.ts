import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { StoreModule } from './store/store.module';
import { RabbitMQModule } from './messaging/rabbitmq.module';
import { LoggerModule } from './common/logging/logger.module';
import { FilesystemModule } from './filesystem/filesystem.module';
import { rabbitmqConfig } from './common/config/rabbitmq.config';
import { databaseConfig } from './common/config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, rabbitmqConfig],
    }),
    DatabaseModule,
    RabbitMQModule,
    StoreModule,
    LoggerModule,
    FilesystemModule,
  ],
})
export class AppModule {}
