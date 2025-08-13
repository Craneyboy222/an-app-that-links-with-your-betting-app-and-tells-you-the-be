import express, { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import Joi from 'joi';
import jwt from 'jsonwebtoken';

// Initialize PostgreSQL client
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT)
});

// Middleware for authenticating and authorizing users
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Joi validation schemas
const betSchema = Joi.object({
  bet_details: Joi.object().required(),
  status: Joi.string().valid('pending', 'won', 'lost').required()
});

// Order management service
const orderService = express.Router();

// Get user bets
orderService.get('/api/v1/bets', authenticateToken, async (req: Request, res: Response) => {
  try {
    const { user_id } = req.user;
    const result = await pool.query('SELECT * FROM Bets WHERE user_id = $1', [user_id]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching bets:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Add a new bet
orderService.post('/api/v1/bets', authenticateToken, async (req: Request, res: Response) => {
  const { error } = betSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  try {
    const { user_id } = req.user;
    const { bet_details, status } = req.body;
    const result = await pool.query(
      'INSERT INTO Bets (user_id, bet_details, status) VALUES ($1, $2, $3) RETURNING *',
      [user_id, bet_details, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error adding bet:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Error handling middleware
orderService.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

export default orderService;
