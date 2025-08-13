import { format } from 'date-fns';

export const formatDate = (date: Date, dateFormat: string = 'yyyy-MM-dd') => {
  try {
    return format(date, dateFormat);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

export const formatNumber = (number: number, decimals: number = 2) => {
  try {
    return number.toFixed(decimals);
  } catch (error) {
    console.error('Error formatting number:', error);
    return '0.00';
  }
};