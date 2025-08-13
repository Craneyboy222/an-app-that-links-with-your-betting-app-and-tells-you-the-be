import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { User } from '../types';

const router = express.Router();
const pool = new Pool();

// Environment variables for secret and token expiration
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const TOKEN_EXPIRATION = '1h';

// Helper function to generate JWT
const generateToken = (user: User) => {
  return jwt.sign({ userId: user.user_id, username: user.username }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
};

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// POST /api/v1/auth/register - Registers a new user
router.post(
  '/register',
  [
    body('username').isString().isLength({ min: 3 }).trim(),
    body('password').isString().isLength({ min: 6 }),
    body('email').isEmail().normalizeEmail()
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, email } = req.body;

    try {
      const client = await pool.connect();
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await client.query(
        'INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING user_id, username, email',
        [username, hashedPassword, email]
      );

      const user = result.rows[0];
      const token = generateToken(user);

      res.status(201).json({ token, user });
    } catch (err) {
      if (err.code === '23505') { // Unique violation
        return res.status(409).json({ error: 'Username or email already exists' });
      }
      next(err);
    }
  }
);

// POST /api/v1/auth/login - Authenticates a user
router.post(
  '/login',
  [
    body('username').isString().trim(),
    body('password').isString()
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    try {
      const client = await pool.connect();
      const result = await client.query(
        'SELECT user_id, username, password_hash FROM Users WHERE username=$1',
        [username]
      );

      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }

      const user = result.rows[0];
      const isValidPassword = await bcrypt.compare(password, user.password_hash);

      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }

      const token = generateToken(user);
      res.status(200).json({ token, user: { userId: user.user_id, username: user.username } });
    } catch (err) {
      next(err);
    }
  }
);

// Error handling middleware
router.use(errorHandler);

export default router;
