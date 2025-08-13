import { Pool } from 'pg';

// Database connection pool optimization
const pool = new Pool({
  max: 20, // Increase max connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Query optimization with indexing
export const createIndexes = async () => {
  await pool.query('CREATE INDEX IF NOT EXISTS idx_users_email ON Users(email);');
  await pool.query('CREATE INDEX IF NOT EXISTS idx_bets_user_id ON Bets(user_id);');
};

export default pool;