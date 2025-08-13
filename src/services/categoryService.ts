import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export const getCategories = async () => {
  try {
    const result = await pool.query('SELECT * FROM Categories');
    return result.rows;
  } catch (error) {
    logger.error(`Failed to get categories: ${error.message}`);
    throw new Error('Category retrieval failed');
  }
};