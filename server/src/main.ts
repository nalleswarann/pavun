import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('PavunBootstrap');
  const app = await NestFactory.create(AppModule);

  // Global Prefixes & Validation
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  // CORS Configuration for Storefront & Admin
  app.enableCors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174',
      'https://pavun.vercel.app',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  logger.log(`PAVUN Haute Couture REST API listening on http://localhost:${port}/api/v1`);
}

bootstrap();
