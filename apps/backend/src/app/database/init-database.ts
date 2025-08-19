import * as mysql from 'mysql2/promise';
import { ConfigService } from '@nestjs/config';
import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';

@Injectable()
export class DatabaseInitializer implements OnApplicationBootstrap {
  private readonly logger = new Logger(DatabaseInitializer.name);

  constructor(private configService: ConfigService) {}

  async onApplicationBootstrap(): Promise<void> {
    try {
      // Create connection
      const connection = await mysql.createConnection({
        host: this.configService.get('APP_DB_HOST') || 'localhost',
        port: Number(this.configService.get('APP_DB_PORT')) || 3306,
        user: this.configService.get('APP_DB_USER') || 'app',
        password: this.configService.get('APP_DB_PASS') || 'app',
        database: this.configService.get('APP_DB_NAME') || 'app',
      });

      // Check if table exists
      const [tables] = await connection.query(
        "SHOW TABLES LIKE 'user_messages'",
      );

      // Create table if it doesn't exist
      if (Array.isArray(tables) && tables.length === 0) {
        this.logger.log('Creating user_messages table...');
        await connection.query(`
          CREATE TABLE IF NOT EXISTS user_messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(255) NOT NULL,
            message TEXT NOT NULL,
            createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          )
        `);
        this.logger.log('user_messages table created successfully.');
      } else {
        this.logger.log('user_messages table already exists.');
      }

      await connection.end();
    } catch (error) {
      this.logger.error(`Error initializing database: ${error.message}`);
      throw error;
    }
  }
}
