/* Configuration */

import dotenv from 'dotenv';

dotenv.config();

/**
 * Retrieves the configuration value for a given key.
 * @param key - The key of the configuration.
 * @returns The configuration value.
 */
export function getConfig(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Configuration for ${key} not found`);
  }
  return value;
}

export const DATABASE_URL = getConfig('DATABASE_URL');
export const JWT_SECRET = getConfig('JWT_SECRET');
export const PORT = parseInt(getConfig('PORT'), 10) || 3000;
