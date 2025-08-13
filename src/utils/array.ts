export const uniqueArray = <T>(arr: T[]): T[] => {
  try {
    return Array.from(new Set(arr));
  } catch (error) {
    console.error('Error getting unique values from array:', error);
    return arr;
  }
};

export const sortArrayByKey = <T>(arr: T[], key: keyof T) => {
  try {
    return arr.sort((a, b) => (a[key] > b[key] ? 1 : -1));
  } catch (error) {
    console.error('Error sorting array by key:', error);
    return arr;
  }
};