/* Color utilities */

/**
 * Converts a hex color to RGB.
 * @param hex - The hex color code.
 * @returns The RGB representation.
 */
export function hexToRgb(hex: string): { r: number, g: number, b: number } {
  if (!/^#([0-9A-F]{3}){1,2}$/i.test(hex)) {
    throw new Error('Invalid hex color');
  }
  let color = hex.substring(1).split('');
  if (color.length === 3) {
    color = [color[0], color[0], color[1], color[1], color[2], color[2]];
  }
  const rgb = parseInt(color.join(''), 16);
  return { r: (rgb >> 16) & 255, g: (rgb >> 8) & 255, b: rgb & 255 };
}

/**
 * Lightens a given hex color.
 * @param hex - The hex color code.
 * @param percent - Percentage to lighten by.
 * @returns Lightened hex color.
 */
export function lighten(hex: string, percent: number): string {
  const rgb = hexToRgb(hex);
  const lightenValue = (color: number) => Math.min(255, Math.floor(color + (255 - color) * percent / 100));
  return `#${((1 << 24) + (lightenValue(rgb.r) << 16) + (lightenValue(rgb.g) << 8) + lightenValue(rgb.b)).toString(16).slice(1)}`;
}
