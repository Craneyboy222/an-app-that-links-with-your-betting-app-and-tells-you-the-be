import { query } from './database';
import { logger } from './logger';

export const seedDatabase = async () => {
  try {
    logger.info('Seeding database...');
    await query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3)', ['user1', 'hashed_password1', 'user1@example.com']);
    await query('INSERT INTO Bets (user_id, bet_details, status) VALUES ($1, $2, $3)', [1, JSON.stringify({ game: 'Game1', amount: 100 }), 'active']);
    await query('INSERT INTO Recommendations (bet_id, recommended_action, confidence_score) VALUES ($1, $2, $3)', [1, 'cash-out', 95.5]);
    logger.info('Seeding completed.');
  } catch (err) {
    logger.error('Seeding error', { err });
    throw err;
  }
};