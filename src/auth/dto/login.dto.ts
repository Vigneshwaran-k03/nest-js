import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  identifier: string; // Can be either username or email

  @IsString()
  @IsNotEmpty()
  password: string;
}
