import { Pool } from 'pg';
import { validateUser, validateBet } from '../lib/validation';
import { logger } from '../lib/logger';

class DatabaseService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async addUser(user: { username: string; password_hash: string; email: string; }) {
    try {
      validateUser(user);
      const result = await this.pool.query(
        'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING user_id',
        [user.username, user.password_hash, user.email]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error adding user:', error);
      throw new Error('Failed to add user');
    }
  }

  async addBet(bet: { user_id: number; bet_details: object; status: string; }) {
    try {
      validateBet(bet);
      const result = await this.pool.query(
        'INSERT INTO Bets (user_id, bet_details, status) VALUES ($1, $2, $3) RETURNING bet_id',
        [bet.user_id, bet.bet_details, bet.status]
      );
      return result.rows[0];
    } catch (error) {
      logger.error('Error adding bet:', error);
      throw new Error('Failed to add bet');
    }
  }

  // Additional methods for handling database operations
}

export default DatabaseService;