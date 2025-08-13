/* Seeding configuration */
import { Client } from 'pg';
import { DATABASE_URL } from './env';

const client = new Client({ connectionString: DATABASE_URL });

export const runSeeding = async () => {
  try {
    await client.connect();
    // Run seeding scripts here
    console.log('Seeding ran successfully');
  } catch (err) {
    console.error('Error running seeding', err);
  } finally {
    await client.end();
  }
};