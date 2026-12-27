import dotenv from 'dotenv';
import { resolve } from 'node:path';

const environment = process.env.NODE_ENV || 'dev';

dotenv.config({
  path: resolve(import.meta.dirname, `.${environment}.env`),
});