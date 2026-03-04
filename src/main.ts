import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {Logger, ValidationPipe} from "@nestjs/common";

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,       // Remove campos que não estão no DTO
            forbidNonWhitelisted: true, // Retorna erro se enviarem campos extras
            transform: true,       // Converte tipos automaticamente (ex: string para number)
        }),
    );

    const port = process.env.PORT ?? 3000;

    await app.listen(port);
    logger.log(`🚀 API de Pagamentos rodando em: http://localhost:${port}`);
}
bootstrap();
