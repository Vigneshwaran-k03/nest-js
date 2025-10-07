import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

import { ProductModule } from './Product/product.module';
import { CartModule } from './Cart/cart.module';
import { BrandModule } from './Brand/brand.module';
import { CategoryModule } from './Category/category.module';
import { AdminModule } from './admin/admin.module';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    ConfigModule.forRoot(),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce-project'),
    ProductModule,
    CartModule,
    BrandModule,
    CategoryModule,
    AdminModule,
    AuthModule,
  ]
})
export class AppModule {}
