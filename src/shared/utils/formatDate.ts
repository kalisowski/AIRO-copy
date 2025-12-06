import { WeatherDateFormat } from '@/features/devices/types/WeatherData';

/**
 * Format a date to YYYY-MM-DD format.
 * @param date The date to format.
 * @returns {string} The formatted date string in YYYY-MM-DD format.
 */
export const formatDate = (date: Date): WeatherDateFormat => {
  const year = date.getFullYear() as unknown as string;
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
};
