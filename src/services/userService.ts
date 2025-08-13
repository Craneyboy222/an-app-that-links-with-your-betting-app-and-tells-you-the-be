import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';
import { User } from '../models/User';

const pool = new Pool({
  user: 'your_db_user',
  host: 'localhost',
  database: 'your_db_name',
  password: 'your_db_password',
  port: 5432,
});

interface RegisterRequest extends Request {
  body: {
    username: string;
    password: string;
    email: string;
  };
}

interface LoginRequest extends Request {
  body: {
    username: string;
    password: string;
  };
}

export const registerUser = async (req: RegisterRequest, res: Response): Promise<void> => {
  await body('username').isString().isLength({ min: 4 }).run(req);
  await body('password').isString().isLength({ min: 6 }).run(req);
  await body('email').isEmail().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }

  const { username, password, email } = req.body;

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const result = await pool.query('INSERT INTO Users (username, password_hash, email) VALUES ($1, $2, $3) RETURNING *', [username, hashedPassword, email]);

    const user: User = result.rows[0];
    const token = jwt.sign({ userId: user.user_id }, 'your_jwt_secret', { expiresIn: '1h' });

    res.status(201).json({ token, user: { id: user.user_id, username: user.username, email: user.email } });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const loginUser = async (req: LoginRequest, res: Response): Promise<void> => {
  await body('username').isString().run(req);
  await body('password').isString().run(req);

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }

  const { username, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);

    if (result.rows.length === 0) {
      res.status(401).json({ error: 'Invalid username or password' });
      return;
    }

    const user: User = result.rows[0];

    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      res.status(401).json({ error: 'Invalid username or password' });
      return;
    }

    const token = jwt.sign({ userId: user.user_id }, 'your_jwt_secret', { expiresIn: '1h' });

    res.status(200).json({ token, user: { id: user.user_id, username: user.username, email: user.email } });
  } catch (error) {
    console.error('Error logging in user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
