import { query } from './database';
import { logger } from './logger';

export const runMigrations = async () => {
  try {
    logger.info('Running migrations...');
    await query(`CREATE TABLE IF NOT EXISTS Users (
      user_id SERIAL PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL
    );`, []);
    await query(`CREATE TABLE IF NOT EXISTS Bets (
      bet_id SERIAL PRIMARY KEY,
      user_id INT REFERENCES Users(user_id),
      bet_details JSONB NOT NULL,
      status VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`, []);
    await query(`CREATE TABLE IF NOT EXISTS Recommendations (
      recommendation_id SERIAL PRIMARY KEY,
      bet_id INT REFERENCES Bets(bet_id),
      recommended_action VARCHAR(50),
      confidence_score DECIMAL(5, 2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );`, []);
    logger.info('Migrations completed.');
  } catch (err) {
    logger.error('Migration error', { err });
    throw err;
  }
};