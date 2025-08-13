import request from 'supertest';
import app from '../app';

let token = '';

describe('User Integration Tests', () => {
  beforeAll(async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ username: 'testuser', password: 'password123' });
    token = res.body.token;
  });

  it('GET /api/v1/bets with token should return bets', async () => {
    const res = await request(app)
      .get('/api/v1/bets')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
  });
});