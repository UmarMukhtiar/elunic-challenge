import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as mysql from 'mysql2/promise';

export interface UserMessage {
  id?: number;
  name: string;
  email: string;
  message: string;
  createdAt?: Date;
}

@Injectable()
export class UserMessagesService {
  private readonly logger = new Logger(UserMessagesService.name);
  
  constructor(private configService: ConfigService) {}

  private async getConnection() {
    return mysql.createConnection({
      host: this.configService.get('APP_DB_HOST') || 'localhost',
      port: Number(this.configService.get('APP_DB_PORT')) || 3306,
      user: this.configService.get('APP_DB_USER') || 'app',
      password: this.configService.get('APP_DB_PASS') || 'app',
      database: this.configService.get('APP_DB_NAME') || 'app',
    });
  }

  async findAll(page = 1, limit = 3): Promise<{ messages: UserMessage[], total: number }> {
    try {
      const connection = await this.getConnection();
      const offset = (page - 1) * limit;
      
      // Get messages with pagination
      const [rows] = await connection.query(
        'SELECT * FROM user_messages ORDER BY createdAt DESC LIMIT ? OFFSET ?',
        [limit, offset]
      );
      
      // Get total count
      const [countResult] = await connection.query('SELECT COUNT(*) as total FROM user_messages');
      const total = countResult[0].total;
      
      await connection.end();
      
      return {
        messages: rows as UserMessage[],
        total
      };
    } catch (error) {
      this.logger.error(`Error finding messages: ${error.message}`);
      throw error;
    }
  }

  async findById(id: number): Promise<UserMessage | null> {
    try {
      const connection = await this.getConnection();
      
      const [rows] = await connection.query(
        'SELECT * FROM user_messages WHERE id = ?',
        [id]
      );
      
      await connection.end();
      
      if (Array.isArray(rows) && rows.length > 0) {
        return rows[0] as UserMessage;
      }
      
      return null;
    } catch (error) {
      this.logger.error(`Error finding message by ID: ${error.message}`);
      throw error;
    }
  }

  async create(userMessage: UserMessage): Promise<UserMessage> {
    try {
      const connection = await this.getConnection();
      
      const [result] = await connection.query(
        'INSERT INTO user_messages (name, email, message) VALUES (?, ?, ?)',
        [userMessage.name, userMessage.email, userMessage.message]
      );
      
      const insertId = (result as any).insertId;
      
      // Get the inserted message
      const [rows] = await connection.query(
        'SELECT * FROM user_messages WHERE id = ?',
        [insertId]
      );
      
      await connection.end();
      
      return rows[0] as UserMessage;
    } catch (error) {
      this.logger.error(`Error creating message: ${error.message}`);
      throw error;
    }
  }

  async count(): Promise<number> {
    try {
      const connection = await this.getConnection();
      
      const [result] = await connection.query('SELECT COUNT(*) as count FROM user_messages');
      
      await connection.end();
      
      return result[0].count;
    } catch (error) {
      this.logger.error(`Error counting messages: ${error.message}`);
      throw error;
    }
  }
}