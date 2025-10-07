import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CartProductDto {
  @IsString()
  @IsNotEmpty()
  productId: string;

  @IsInt()
  @Min(1)
  quantity: number;
}
