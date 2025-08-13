/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 5, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time in ms before a connection is closed due to inactivity
  connectionTimeoutMillis: 2000, // Time in ms to wait for a connection to be established
  maxUses: 7500, // Max number of times a connection can be reused before being destroyed
  logLevel: 'info' // Logging level for connection pool activity
};
