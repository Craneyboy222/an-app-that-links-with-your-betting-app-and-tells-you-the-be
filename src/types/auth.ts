/* Authentication types */

/**
 * Represents authentication token.
 */
export interface AuthToken {
  token: string;
  expiresIn: number; // in seconds
}

/**
 * Represents authentication response.
 */
export interface AuthResponse {
  user: User;
  token: AuthToken;
}