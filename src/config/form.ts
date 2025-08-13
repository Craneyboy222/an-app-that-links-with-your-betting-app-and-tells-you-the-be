/* Form configuration */
export const FORM_CONFIG = {
  usernameMinLength: 3,
  usernameMaxLength: 30,
  passwordMinLength: 8,
  passwordComplexityRegex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  emailRegex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
  maxBetsPerUser: 100,
  notificationPreferences: ['email', 'sms', 'push'] // Available notification channels
};
