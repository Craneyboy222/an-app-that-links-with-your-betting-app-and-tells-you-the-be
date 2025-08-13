import { Pool } from 'pg';
import { expect } from '@jest/globals';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

describe('Database Unit Tests', () => {
  afterAll(async () => {
    await pool.end();
  });

  test('User table should have expected columns', async () => {
    const res = await pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'users'");
    const columns = res.rows.map(row => row.column_name);
    expect(columns).toEqual(expect.arrayContaining(['user_id', 'username', 'password_hash', 'email']));
  });

  test('Bet table should have expected constraints', async () => {
    const res = await pool.query("SELECT constraint_name FROM information_schema.table_constraints WHERE table_name = 'bets' AND constraint_type = 'FOREIGN KEY'");
    const constraints = res.rows.map(row => row.constraint_name);
    expect(constraints).toContain('bets_user_id_fkey');
  });

  test('Recommendations table should have a confidence_score column of type DECIMAL', async () => {
    const res = await pool.query("SELECT data_type FROM information_schema.columns WHERE table_name = 'recommendations' AND column_name = 'confidence_score'");
    expect(res.rows[0].data_type).toBe('numeric');
  });
});