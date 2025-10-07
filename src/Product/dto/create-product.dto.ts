import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString() @IsNotEmpty() productName: string;
  @IsNumber() price: number;
  @IsString() @IsNotEmpty() category: string;
  @IsString() @IsOptional() subCategory?: string;
  @IsString() @IsNotEmpty() brand: string;
}
