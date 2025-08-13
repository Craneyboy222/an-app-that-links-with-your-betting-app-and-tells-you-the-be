import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('GET /api/v1/bets should return a list of bets', async () => {
    const res = await request(app).get('/api/v1/bets');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('bets');
  });

  it('POST /api/v1/bets should create a new bet', async () => {
    const bet = { user_id: 1, bet_details: { amount: 100, odds: 2.0 } };
    const res = await request(app).post('/api/v1/bets').send(bet);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('bet_id');
  });
});