/* Image utilities */

/**
 * Resizes an image to the given width and height.
 * @param image - The source image.
 * @param width - Desired width.
 * @param height - Desired height.
 * @returns The resized image.
 */
export function resizeImage(image: HTMLImageElement, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to get 2D context');
  }
  ctx.drawImage(image, 0, 0, width, height);
  return canvas;
}

/**
 * Converts an image to base64.
 * @param image - The source image.
 * @returns Base64 string of the image.
 */
export function toBase64(image: HTMLImageElement): Promise<string> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return reject('Failed to get 2D context');
    }
    ctx.drawImage(image, 0, 0);
    canvas.toDataURL('image/png', (err, base64) => {
      if (err) reject(err);
      else resolve(base64);
    });
  });
}
