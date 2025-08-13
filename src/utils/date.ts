import { differenceInDays, addDays } from 'date-fns';

export const daysBetween = (startDate: Date, endDate: Date) => {
  try {
    return differenceInDays(endDate, startDate);
  } catch (error) {
    console.error('Error calculating days between:', error);
    return 0;
  }
};

export const addDaysToDate = (date: Date, days: number) => {
  try {
    return addDays(date, days);
  } catch (error) {
    console.error('Error adding days to date:', error);
    return date;
  }
};