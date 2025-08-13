import { app } from '../../src/app';
import request from 'supertest';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  // Setup necessary database state
});

afterAll(async () => {
  await pool.end();
});

describe('Database Integration Tests', () => {
  test('GET /api/v1/bets should return list of bets', async () => {
    const response = await request(app).get('/api/v1/bets').set('Authorization', 'Bearer validToken');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('bets');
  });

  test('POST /api/v1/bets should add a new bet', async () => {
    const newBet = { bet_details: { amount: 10, team: 'A' }, status: 'pending' };
    const response = await request(app).post('/api/v1/bets').send(newBet).set('Authorization', 'Bearer validToken');
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('bet_id');
  });
});