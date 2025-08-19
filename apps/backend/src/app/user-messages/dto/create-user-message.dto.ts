import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateUserMessageDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255)
  email: string;

  @IsString()
  @IsNotEmpty()
  message: string;
}