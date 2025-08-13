import { Request, Response, NextFunction } from 'express';
import { Bet } from '../models/Bet';
import { Recommendation } from '../models/Recommendation';

class AnalyticsService {
  async getBetStatistics(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user.id;
      const bets = await Bet.findAll({ where: { user_id: userId } });
      const totalBets = bets.length;
      const activeBets = bets.filter((bet) => bet.status === 'active').length;
      res.json({ totalBets, activeBets });
    } catch (error) {
      console.error('Error fetching bet statistics:', error);
      next(error);
    }
  }

  async getRecommendationStats(req: Request, res: Response, next: NextFunction) {
    try {
      const recommendations = await Recommendation.findAll();
      const totalRecommendations = recommendations.length;
      const averageConfidence = recommendations.reduce((acc, rec) => acc + rec.confidence_score, 0) / totalRecommendations || 0;
      res.json({ totalRecommendations, averageConfidence });
    } catch (error) {
      console.error('Error fetching recommendation statistics:', error);
      next(error);
    }
  }
}

export const analyticsService = new AnalyticsService();