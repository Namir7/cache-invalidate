import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  const swagger = new DocumentBuilder()
    .setTitle('Simple blog app')
    .setDescription('')
    .setVersion('1.0.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, swagger);

  SwaggerModule.setup('api', app, documentFactory, {
    swaggerOptions: {
      operationsSorter: 'method',
    },
  });

  const configService = app.get(ConfigService);
  const port = configService.getOrThrow<number>('http.port');

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  await app.listen(port);

  console.log(`\nServer listening on port: ${port}`);
}
bootstrap();
