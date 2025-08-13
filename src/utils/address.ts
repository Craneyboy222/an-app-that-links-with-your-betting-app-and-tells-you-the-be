/* Address utilities */

/**
 * Validates an address object.
 * @param address - The address to validate.
 * @returns Whether the address is valid.
 */
export function validateAddress(address: { street: string, city: string, zip: string, country: string }): boolean {
  const { street, city, zip, country } = address;
  return street.length > 0 && city.length > 0 && zip.length > 0 && /^[A-Z]{2}$/.test(country);
}

/**
 * Formats an address to a single line string.
 * @param address - The address to format.
 * @returns The formatted address string.
 */
export function formatAddress(address: { street: string, city: string, zip: string, country: string }): string {
  if (!validateAddress(address)) {
    throw new Error('Invalid address');
  }
  return `${address.street}, ${address.city}, ${address.zip}, ${address.country}`;
}
