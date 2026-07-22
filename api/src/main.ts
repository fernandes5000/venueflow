import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';

import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors({ origin: ['http://localhost:4200', 'http://localhost:4000'] });
  app.use(helmet());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const openApiConfig = new DocumentBuilder()
    .setTitle('VenueFlow API')
    .setDescription('Curated Central Florida experiences and itinerary optimization.')
    .setVersion('1.0')
    .addTag('experiences')
    .addTag('planner')
    .build();
  const document = SwaggerModule.createDocument(app, openApiConfig);
  SwaggerModule.setup('docs', app, document, {
    customSiteTitle: 'VenueFlow API Docs',
  });

  app.enableShutdownHooks();
  await app.listen(process.env['API_PORT'] ?? 3000);
}

void bootstrap();
