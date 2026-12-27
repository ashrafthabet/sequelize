import '../config/env.js';
import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  process.env.DB_NAME || 'assignment5',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    logging: false,
  },
);

export async function connectDB() {
  await sequelize.authenticate();
  // Create missing tables without dropping or altering existing data.
  await sequelize.sync();
  console.log('Database connected successfully.');
}
