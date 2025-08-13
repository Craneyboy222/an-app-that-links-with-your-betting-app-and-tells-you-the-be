import { Request, Response, NextFunction } from 'express';
import { pool } from '../db'; // Assuming a PostgreSQL pool instance is available
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';

// Utility function for logging
const logError = (message: string, error: any) => {
  console.error(`${message} - ${error}`);
};

// User Authentication and Authorization middleware
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Service for user registration
export const registerUser = [
  body('username').isString(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const result = await pool.query(
        'INSERT INTO Users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING user_id',
        [username, email, passwordHash]
      );
      res.status(201).json({ userId: result.rows[0].user_id });
    } catch (error) {
      logError('User registration failed', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
];

// Service for user login
export const loginUser = [
  body('email').isEmail(),
  body('password').isString(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      const user = result.rows[0];

      if (user && await bcrypt.compare(password, user.password_hash)) {
        const token = jwt.sign({ userId: user.user_id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
        res.json({ token });
      } else {
        res.status(401).json({ error: 'Invalid credentials' });
      }
    } catch (error) {
      logError('User login failed', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
];

// Service for fetching user's bets
export const getUserBets = async (req: Request, res: Response) => {
  try {
    const userId = req.user.userId;
    const result = await pool.query('SELECT * FROM Bets WHERE user_id = $1', [userId]);
    res.json(result.rows);
  } catch (error) {
    logError('Fetching user bets failed', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Service for adding a new bet
export const addBet = [
  body('betDetails').isObject(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { betDetails } = req.body;
    const userId = req.user.userId;
    try {
      const result = await pool.query(
        'INSERT INTO Bets (user_id, bet_details, status) VALUES ($1, $2, $3) RETURNING bet_id',
        [userId, betDetails, 'active']
      );
      res.status(201).json({ betId: result.rows[0].bet_id });
    } catch (error) {
      logError('Adding a new bet failed', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
];

// Service for fetching recommendations
export const getRecommendations = async (req: Request, res: Response) => {
  try {
    const userId = req.user.userId;
    const result = await pool.query(
      'SELECT r.* FROM Recommendations r JOIN Bets b ON r.bet_id = b.bet_id WHERE b.user_id = $1',
      [userId]
    );
    res.json(result.rows);
  } catch (error) {
    logError('Fetching recommendations failed', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
