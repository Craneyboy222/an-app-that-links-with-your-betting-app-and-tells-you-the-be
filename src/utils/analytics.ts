/* Analytics utilities */

/**
 * Calculates mean of an array of numbers.
 * @param numbers - The numbers to calculate the mean of.
 * @returns The mean value.
 */
export function calculateMean(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error('Cannot calculate mean of empty array');
  }
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  return sum / numbers.length;
}

/**
 * Calculates standard deviation of an array of numbers.
 * @param numbers - The numbers to calculate the standard deviation of.
 * @returns The standard deviation.
 */
export function calculateStandardDeviation(numbers: number[]): number {
  const mean = calculateMean(numbers);
  const variance = numbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / numbers.length;
  return Math.sqrt(variance);
}
