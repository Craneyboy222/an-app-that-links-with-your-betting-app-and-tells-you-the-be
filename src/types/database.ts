/* Database types */

/**
 * Represents a bet placed by a user.
 */
export interface Bet {
  betId: number;
  userId: number;
  betDetails: any;
  status: string;
  createdAt: Date;
}

/**
 * Represents a recommendation for a bet.
 */
export interface Recommendation {
  recommendationId: number;
  betId: number;
  recommendedAction: string;
  confidenceScore: number;
  createdAt: Date;
}