/* Object utilities */

/**
 * Deeply merges two objects.
 * @param target - The target object.
 * @param source - The source object.
 * @returns The merged object.
 */
export function deepMerge(target: any, source: any): any {
  if (typeof target !== 'object' || typeof source !== 'object') {
    throw new Error('Both target and source must be objects');
  }
  for (const key in source) {
    if (source[key] instanceof Object && key in target) {
      Object.assign(source[key], deepMerge(target[key], source[key]));
    }
  }
  return { ...target, ...source };
}

/**
 * Safely gets a nested property from an object.
 * @param obj - The object to query.
 * @param path - The path to the property.
 * @returns The value at the specified path, or undefined if not found.
 */
export function getNested(obj: any, path: string): any {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}
