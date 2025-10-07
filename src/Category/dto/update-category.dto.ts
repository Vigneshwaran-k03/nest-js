import { IsOptional, IsString } from 'class-validator';

export class UpdateCategoryDto {
  @IsOptional() @IsString() categoryName?: string;
  @IsOptional() @IsString() subCategory?: string;
  @IsOptional() @IsString() description?: string;
}
