import { getUserById, updateUserSettings } from '../services/user';
import { User } from '../models/User';

describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const userId = 1;
    const result = await getUserById(userId);
    expect(result).toBeInstanceOf(User);
    expect(result.user_id).toBe(userId);
  });

  it('should update user settings successfully', async () => {
    const userId = 1;
    const settings = { notifications: true, theme: 'dark' };
    const result = await updateUserSettings(userId, settings);
    expect(result.settings.notifications).toBe(true);
    expect(result.settings.theme).toBe('dark');
  });
});