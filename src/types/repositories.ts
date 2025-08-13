import { User, Bet, Recommendation } from './models';

export type UserRepository = {
  findUserById: (userId: number) => Promise<User | null>;
  createUser: (user: Omit<User, 'user_id'>) => Promise<User>;
};

export type BetRepository = {
  findBetsByUserId: (userId: number) => Promise<Bet[]>;
  createBet: (bet: Omit<Bet, 'bet_id'>) => Promise<Bet>;
};

export type RecommendationRepository = {
  findRecommendationsByBetId: (betId: number) => Promise<Recommendation[]>;
  createRecommendation: (recommendation: Omit<Recommendation, 'recommendation_id'>) => Promise<Recommendation>;
};