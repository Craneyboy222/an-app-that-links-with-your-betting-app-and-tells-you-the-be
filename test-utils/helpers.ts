import { Pool } from 'pg';

const pool = new Pool({
  // Database connection configuration
});

export const setupTestDB = async () => {
  await pool.query('CREATE DATABASE testdb');
};

export const teardownTestDB = async () => {
  await pool.query('DROP DATABASE testdb');
};