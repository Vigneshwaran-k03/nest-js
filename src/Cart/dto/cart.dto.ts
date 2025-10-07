import { IsNotEmpty, IsString, IsArray, ArrayNotEmpty } from 'class-validator';

export class CreateCartDto {
  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  products: string[];
}

export class UpdateCartDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  products: string[];
}
