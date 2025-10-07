import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('E-commerce API')
    .setDescription('API documentation for the e-commerce application')
    .setVersion('1.0')
    .addTag('products', 'Product management endpoints')
    .addTag('brands', 'Brand management endpoints')
    .addTag('categories', 'Category management endpoints')
    .addTag('carts', 'Shopping cart endpoints')
    .addTag('admin', 'Admin management endpoints')
    .addTag('auth', 'Authentication endpoints')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3001);
  console.log('Application is running on: http://localhost:3001');
  console.log('Swagger documentation is available at: http://localhost:3001/api');
}
bootstrap();
