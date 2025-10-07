import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Brand, BrandSchema } from './brand.schema';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Brand.name, schema: BrandSchema }])],
  providers: [BrandService],
  controllers: [BrandController],
  exports: [BrandService], // export for ProductModule to use
})
export class BrandModule {}
