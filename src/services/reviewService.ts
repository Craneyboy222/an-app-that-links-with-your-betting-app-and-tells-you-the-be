import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export const getReviewsByProductId = async (productId: number) => {
  try {
    const result = await pool.query('SELECT * FROM Reviews WHERE product_id = $1', [productId]);
    return result.rows;
  } catch (error) {
    logger.error(`Failed to get reviews: ${error.message}`);
    throw new Error('Review retrieval failed');
  }
};