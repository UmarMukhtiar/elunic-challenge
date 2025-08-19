import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseService } from './database.service';
import { DatabaseInitializer } from './init-database';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get('APP_DB_HOST') || 'localhost',
        port: configService.get<number>('APP_DB_PORT') || 3306,
        username: configService.get('APP_DB_USER') || 'app',
        password: configService.get('APP_DB_PASS') || 'app',
        database: configService.get('APP_DB_NAME') || 'app',
        entities: [__dirname + '/../**/*.entity.{js,ts}'],
        migrations: [__dirname + '/../../migrations/**/*.{js,ts}'],
        migrationsRun: false,
        synchronize: false, // Set to false in production to avoid auto schema sync
      }),
    }),
  ],
  providers: [DatabaseService, DatabaseInitializer],
  exports: [DatabaseService],
})
export class DatabaseModule {}
