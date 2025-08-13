/* API types */

/**
 * Represents a standard API response format.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

/**
 * Represents a request to add a new bet.
 */
export interface AddBetRequest {
  userId: number;
  betDetails: any; // Assuming bet details come in a flexible format
}

/**
 * Represents a response containing a list of bets.
 */
export interface BetsResponse {
  bets: Bet[];
}

/**
 * Represents a response containing recommendations.
 */
export interface RecommendationsResponse {
  recommendations: Recommendation[];
}