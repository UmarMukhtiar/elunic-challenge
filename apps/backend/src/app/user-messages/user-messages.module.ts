import { Module } from '@nestjs/common';
import { UserMessagesService } from './user-messages.service';
import { UserMessagesController } from './user-messages.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  controllers: [UserMessagesController],
  providers: [UserMessagesService],
  exports: [UserMessagesService],
})
export class UserMessagesModule {}
