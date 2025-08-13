import { authenticateUser, registerUser } from '../services/auth';
import { User } from '../models/User';

describe('Authentication Service', () => {
  it('should authenticate a user with valid credentials', async () => {
    const user = { username: 'testuser', password: 'password123' };
    const result = await authenticateUser(user);
    expect(result).toHaveProperty('token');
  });

  it('should not authenticate a user with invalid credentials', async () => {
    const user = { username: 'testuser', password: 'wrongpassword' };
    await expect(authenticateUser(user)).rejects.toThrow('Invalid credentials');
  });

  it('should register a new user successfully', async () => {
    const user = { username: 'newuser', password: 'password123', email: 'newuser@example.com' };
    const result = await registerUser(user);
    expect(result).toBeInstanceOf(User);
    expect(result.username).toBe('newuser');
  });

  it('should not register a user with an existing username', async () => {
    const user = { username: 'testuser', password: 'password123', email: 'testuser@example.com' };
    await expect(registerUser(user)).rejects.toThrow('Username already exists');
  });
});