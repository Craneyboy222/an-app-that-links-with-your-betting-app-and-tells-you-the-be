import { Pool } from 'pg';
import { runMigrations } from '../lib/migrations';
import { logger } from '../lib/logger';

class MigrationService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async migrate() {
    try {
      await runMigrations(this.pool);
      logger.info('Migrations run successfully');
    } catch (error) {
      logger.error('Error running migrations:', error);
      throw new Error('Failed to run migrations');
    }
  }
}

export default MigrationService;