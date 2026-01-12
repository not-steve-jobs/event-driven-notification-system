import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigType } from '@nestjs/config';
import { databaseConfig } from '../common/config/database.config';
import { StoredData } from './entities/stored-data.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (db: ConfigType<typeof databaseConfig>) => ({
        type: 'postgres',
        host: db.host,
        port: db.port,
        username: db.user,
        password: db.password,
        database: db.name,
        entities: [StoredData],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([StoredData]),
  ],
})
export class DatabaseModule {}
