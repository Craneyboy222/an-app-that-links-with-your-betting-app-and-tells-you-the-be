import { Pool } from 'pg';
import { logger } from '../lib/logger';

class SeedingService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async seed() {
    try {
      // Example seed data
      await this.pool.query("INSERT INTO Users (username, password_hash, email) VALUES ('admin', 'hashed_password', 'admin@example.com')");
      logger.info('Database seeded successfully');
    } catch (error) {
      logger.error('Error seeding database:', error);
      throw new Error('Failed to seed database');
    }
  }
}

export default SeedingService;