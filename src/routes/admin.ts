import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';

// Database pool
const pool = new Pool();

// Admin routes
const adminRouter = express.Router();

// Middleware for admin authentication
const adminAuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  } catch (err) {
    console.error('Authentication error:', err);
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Admin route to get all users
adminRouter.get('/users', adminAuthMiddleware, async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT user_id, username, email FROM Users');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin route to delete a user
adminRouter.delete('/users/:id', adminAuthMiddleware, [
  check('id').isInt().withMessage('Invalid user ID'),
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const userId = parseInt(req.params.id);
  try {
    const result = await pool.query('DELETE FROM Users WHERE user_id = $1 RETURNING *', [userId]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin route to get all bets
adminRouter.get('/bets', adminAuthMiddleware, async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT bet_id, user_id, bet_details, status, created_at FROM Bets');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching bets:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin route to update bet status
adminRouter.put('/bets/:id', adminAuthMiddleware, [
  check('id').isInt().withMessage('Invalid bet ID'),
  check('status').isString().withMessage('Invalid status'),
], async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const betId = parseInt(req.params.id);
  const { status } = req.body;
  try {
    const result = await pool.query('UPDATE Bets SET status = $1 WHERE bet_id = $2 RETURNING *', [status, betId]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Bet not found' });
    }
    res.json({ message: 'Bet status updated successfully', bet: result.rows[0] });
  } catch (err) {
    console.error('Error updating bet status:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default adminRouter;
