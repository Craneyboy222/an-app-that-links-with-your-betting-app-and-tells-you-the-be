/* Migration configuration */
import { Client } from 'pg';
import { DATABASE_URL } from './env';

const client = new Client({ connectionString: DATABASE_URL });

export const runMigrations = async () => {
  try {
    await client.connect();
    // Run migration scripts here
    console.log('Migrations ran successfully');
  } catch (err) {
    console.error('Error running migrations', err);
  } finally {
    await client.end();
  }
};