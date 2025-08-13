/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  userId: number;
  username: string;
  email: string;
}

/**
 * Represents user registration data.
 */
export interface UserRegistration {
  username: string;
  password: string;
  email: string;
}

/**
 * Represents user login data.
 */
export interface UserLogin {
  username: string;
  password: string;
}