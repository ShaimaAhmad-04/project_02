import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe.js';
import { LoggerMiddleware } from './middlewares/logger.middleware.js';
import { ConsoleLogger } from '@nestjs/common';
import winston from 'winston';
import { WinstonModule } from 'nest-winston';


//The entry file of the application. It uses NestFactory to create a Nest application instance.

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: WinstonModule.createLogger({
      transports: [
        // Console: readable and colored
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          )
        }),

        // File: structured JSON
        new winston.transports.File({
          filename: 'logs/application.log',
          format: winston.format.json()
        })
      ]
    })
  });


  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));
  app.enableCors({
    origin: '*', // Allow requests from any origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allow specific HTTP methods
    allowedHeaders: 'Content-Type, Accept,Authorization', // Allow specific headers
  });
  // app.use(LoggerMiddleware)

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Application is running on: ${await app.getUrl()}`);

}
await bootstrap();
