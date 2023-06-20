import { ConfigModule, ConfigService } from '@nestjs/config';
import { readFileSync } from 'fs';
import { DataSourceOptions } from 'typeorm';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';

ConfigModule.forRoot();

const configService = new ConfigService();

const databaseConfig: DataSourceOptions = {
  name: 'default',
  type: 'cockroachdb',
  host: configService.get('DB_HOST'),
  port: configService.get('DB_PORT'),
  username: configService.get('DB_USERNAME'),
  password: configService.get('DB_PASSWORD'),
  database: configService.get('DB_DATABASE'),
  ssl: {
    ca: readFileSync(String(configService.get('DB_SSL_CA'))).toString(),
  },
  timeTravelQueries: false,
  entities: ['dist/src/entities/**/*.entity.js'],
  migrations: ['dist/src/db/migrations/*.js'],
  synchronize: false,
  logging: true,
  migrationsRun: false,
  namingStrategy: new SnakeNamingStrategy(),
  schema: configService.get('DB_SCHEMA'),
};

export default databaseConfig;
