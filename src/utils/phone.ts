/* Phone utilities */

/**
 * Validates a phone number against a given pattern.
 * @param phoneNumber - The phone number to validate.
 * @returns Whether the phone number is valid.
 */
export function validatePhoneNumber(phoneNumber: string): boolean {
  const regex = /^\+?[1-9]\d{1,14}$/;
  return regex.test(phoneNumber);
}

/**
 * Formats a phone number to international E.164 format.
 * @param phoneNumber - The phone number to format.
 * @returns The formatted phone number.
 */
export function formatPhoneNumber(phoneNumber: string): string {
  if (!validatePhoneNumber(phoneNumber)) {
    throw new Error('Invalid phone number');
  }
  return phoneNumber.replace(/[^\d+]/g, '');
}
