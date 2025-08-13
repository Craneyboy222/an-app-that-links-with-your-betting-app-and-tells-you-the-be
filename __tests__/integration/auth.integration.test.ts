import request from 'supertest';
import app from '../app';

let token = '';

describe('Auth Integration Tests', () => {
  beforeAll(async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ username: 'testuser', password: 'password123' });
    token = res.body.token;
  });

  it('should authenticate and return a token', async () => {
    expect(token).toBeDefined();
  });

  it('should fail authentication with incorrect credentials', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ username: 'testuser', password: 'wrongpassword' });
    expect(res.statusCode).toBe(401);
  });
});