import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class DatabaseService implements OnApplicationBootstrap {
  private readonly logger = new Logger(DatabaseService.name);

  constructor(
    @InjectDataSource() private dataSource: DataSource,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    try {
      // Test database connection
      if (this.dataSource.isInitialized) {
        this.logger.log('Database connection established successfully');
        
        // Get database info
        const dbInfo = await this.dataSource.query('SELECT DATABASE() as db');
        this.logger.log(`Connected to database: ${dbInfo[0].db}`);
      } else {
        this.logger.error('Database connection failed');
      }
    } catch (error) {
      this.logger.error(`Database connection error: ${error.message}`);
    }
  }
}
