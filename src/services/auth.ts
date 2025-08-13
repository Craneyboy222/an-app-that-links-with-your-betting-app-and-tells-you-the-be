import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, JWT_EXPIRATION } from '../config/security';
import { User } from '../models/User';

export const loginUser = async (username: string, password: string) => {
  const user = await User.findOne({ where: { username } });
  if (!user || !await bcrypt.compare(password, user.password_hash)) {
    throw new Error('Invalid credentials');
  }
  const token = jwt.sign({ id: user.user_id, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
  return token;
};

export const registerUser = async (username: string, password: string, email: string) => {
  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = await User.create({ username, password_hash: passwordHash, email });
  return newUser;
};