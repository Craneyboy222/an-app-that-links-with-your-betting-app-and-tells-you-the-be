/* TypeScript types */
export interface User {
  userId: number;
  username: string;
  passwordHash: string;
  email: string;
}

export interface Bet {
  betId: number;
  userId: number;
  betDetails: Record<string, any>;
  status: string;
  createdAt: Date;
}

export interface Recommendation {
  recommendationId: number;
  betId: number;
  recommendedAction: string;
  confidenceScore: number;
  createdAt: Date;
}
