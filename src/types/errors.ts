/* Error types */

/**
 * Represents a generic error response format.
 */
export interface ErrorResponse {
  error: string;
  message: string;
  details?: any;
}

/**
 * Represents an error specific to authentication.
 */
export interface AuthError {
  error: 'AUTHENTICATION_ERROR';
  message: string;
}