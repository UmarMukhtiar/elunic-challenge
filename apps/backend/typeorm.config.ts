import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Load environment variables
const env = process.env.NODE_ENV || 'local';
const dotEnvPath = path.resolve(process.cwd(), `.env.${env}`);

if (fs.existsSync(dotEnvPath)) {
  dotenv.config({ path: dotEnvPath });
} else {
  dotenv.config({ path: path.resolve(process.cwd(), '.env.example') });
}

export const dataSourceOptions: DataSourceOptions = {
  type: 'mysql',
  host: process.env.APP_DB_HOST || 'localhost',
  port: parseInt(process.env.APP_DB_PORT || '3306', 10),
  username: process.env.APP_DB_USER || 'app',
  password: process.env.APP_DB_PASS || 'app',
  database: process.env.APP_DB_NAME || 'app',
  entities: ['dist/apps/backend/**/*.entity.js', 'apps/backend/src/**/*.entity.ts'],
  migrations: ['dist/apps/backend/src/migrations/*.js', 'apps/backend/src/migrations/*.ts'],
  migrationsTableName: 'migrations',
  synchronize: false,
  logging: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
