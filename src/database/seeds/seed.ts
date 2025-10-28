import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { SeederService } from './seeder.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const seeder = app.get(SeederService);

  try {
    const args = process.argv.slice(2);
    const command = args[0];

    switch (command) {
      case 'clear':
        await seeder.clear();
        break;
      case 'reset':
        await seeder.reset();
        break;
      default:
        await seeder.seed();
    }

    await app.close();
    process.exit(0);
  } catch (error) {
    console.error('Error durante el seeding:', error);
    await app.close();
    process.exit(1);
  }
}

bootstrap();

