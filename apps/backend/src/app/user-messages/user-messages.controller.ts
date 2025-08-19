import { Body, Controller, Get, Param, Post, Query, ValidationPipe } from '@nestjs/common';
import { UserMessagesService, UserMessage } from './user-messages.service';
import { CreateUserMessageDto } from './dto/create-user-message.dto';
import { PaginationDto } from './dto/pagination.dto';

@Controller('messages')
export class UserMessagesController {
  constructor(private readonly userMessagesService: UserMessagesService) {}

  @Post()
  async create(@Body(ValidationPipe) createUserMessageDto: CreateUserMessageDto): Promise<UserMessage> {
    return this.userMessagesService.create(createUserMessageDto);
  }

  @Get()
  async findAll(@Query(ValidationPipe) paginationDto: PaginationDto): Promise<{ messages: UserMessage[], total: number, page: number, limit: number }> {
    const { page = 1, limit = 3 } = paginationDto;
    
    const result = await this.userMessagesService.findAll(page, limit);
    
    return {
      messages: result.messages,
      total: result.total,
      page,
      limit
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserMessage> {
    return this.userMessagesService.findById(parseInt(id, 10));
  }
}
