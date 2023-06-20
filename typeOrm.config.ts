import { DataSource } from 'typeorm';

// eslint-disable-next-line import/extensions
import databaseConfig from './database.config';

const AppDataSource = new DataSource(databaseConfig);

export default AppDataSource;
