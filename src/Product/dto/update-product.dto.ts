import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateProductDto {
  @IsString() @IsNotEmpty() productName?: string;
  @IsNumber() @IsNotEmpty() price?: number;
  @IsString() @IsOptional() category?: string;
  @IsString() @IsOptional() subCategory?: string;
  @IsString() @IsOptional() brand?: string;
}
