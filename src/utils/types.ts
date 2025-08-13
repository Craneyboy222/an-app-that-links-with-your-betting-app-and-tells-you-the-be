interface User {
  user_id: number;
  username: string;
  password_hash: string;
  email: string;
}

interface Bet {
  bet_id: number;
  user_id: number;
  bet_details: object;
  status: string;
  created_at: Date;
}

interface Recommendation {
  recommendation_id: number;
  bet_id: number;
  recommended_action: string;
  confidence_score: number;
  created_at: Date;
}

export type { User, Bet, Recommendation };