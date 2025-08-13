import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';

class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      // Check if the user has admin privileges
      if (!req.user || !req.user.isAdmin) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      const users = await User.findAll();
      res.json(users);
    } catch (error) {
      console.error('Error fetching users:', error);
      next(error);
    }
  }

  async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user || !req.user.isAdmin) {
        return res.status(403).json({ message: 'Forbidden' });
      }
      const { userId } = req.params;
      await User.destroy({ where: { user_id: userId } });
      res.json({ message: 'User deleted successfully' });
    } catch (error) {
      console.error('Error deleting user:', error);
      next(error);
    }
  }
}

export const adminService = new AdminService();