import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getUserBets, getUserRecommendations } from '../services/userService';

export const getUserBetsController = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const bets = await getUserBets(userId);
    res.status(200).json(bets);
  } catch (error) {
    console.error('Error fetching user bets:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getUserRecommendationsController = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user.id;
    const recommendations = await getUserRecommendations(userId);
    res.status(200).json(recommendations);
  } catch (error) {
    console.error('Error fetching user recommendations:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};