import { Router, Request, Response } from 'express';
import { checkAuth } from '../middleware/auth';

const router = Router();

router.get('/v1/bets', checkAuth, (req: Request, res: Response) => {
  // Logic to retrieve user's bets
  res.send('Retrieve user bets');
});

router.post('/v1/bets', checkAuth, (req: Request, res: Response) => {
  // Logic to add a new bet
  res.send('Add new bet');
});

router.get('/v1/recommendations', checkAuth, (req: Request, res: Response) => {
  // Logic to retrieve recommendations
  res.send('Retrieve recommendations');
});

router.post('/v1/auth/login', (req: Request, res: Response) => {
  // Logic to authenticate user
  res.send('User login');
});

router.post('/v1/auth/register', (req: Request, res: Response) => {
  // Logic to register user
  res.send('User registration');
});

router.get('/v1/stats', checkAuth, (req: Request, res: Response) => {
  // Logic to retrieve stats
  res.send('Retrieve stats');
});

export { router as apiRouter };