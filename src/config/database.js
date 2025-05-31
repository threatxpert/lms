import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import { logger } from '../utils/logger.js';

dotenv.config();

const { DATABASE_URL, NODE_ENV } = process.env;

const sequelize = new Sequelize(DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  logging: msg => logger.debug(msg),
  dialectOptions: {
    ssl: NODE_ENV === 'production' || true ? {
      require: true,
      rejectUnauthorized: false, // for self-signed certs or Render
    } : false
  }
});

export { sequelize };