import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // Habilita CORS (útil se o front-end rodar em outra porta/domínio)
    app.enableCors();

    // Define porta padrão 3001 para não conflitar com projetos existentes
    const port = process.env.PORT || 3001;

    await app.listen(port);
    console.log(`🚀 GestemACS Middleware rodando na porta ${port}`);
}

bootstrap();
