import { Pool } from 'pg';
import { logger } from '../lib/logger';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      max: 20,
      idleTimeoutMillis: 30000
    });

    this.pool.on('error', (err: Error) => {
      logger.error('Unexpected error on idle client', err);
      process.exit(-1);
    });
  }

  getPool() {
    return this.pool;
  }

  async closePool() {
    await this.pool.end();
  }
}

export default ConnectionPoolService;