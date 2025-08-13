/* Event configuration */
export const EVENT_CONFIG = {
  eventSource: 'enterprise_app', // Source identifier for events
  eventTypes: ['USER_LOGIN', 'USER_LOGOUT', 'BET_PLACED', 'BET_UPDATED', 'RECOMMENDATION_GENERATED'],
  loggingEnabled: true, // Enable logging for events
  maxEventSize: 1024, // Maximum size of an event in bytes
  retryPolicy: {
    maxRetries: 3, // Maximum number of retry attempts for failed events
    retryInterval: 5000 // Time in ms between retry attempts
  }
};
