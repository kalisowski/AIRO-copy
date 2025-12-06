import { HistoricalAirQualityDataPoint } from '@/features/devices/types/AirQualityData';
import { HistoricalWeatherDataPoint } from '@/features/devices/types/WeatherData';

/**
 *  Gets every second hourly tick from the data (0, 2, 4, 6, etc).
 *  This function extracts unique even hours from the provided data points and returns them as an array of strings.
 * @param data An array of historical data points, which can be either air quality or weather data.
 * @returns An array of unique hourly ticks showing only even hours.
 */
export const getHourlyTicks = (
  data: HistoricalAirQualityDataPoint[] | HistoricalWeatherDataPoint[],
) => {
  const uniqueHours = new Map<string, string>();

  data.forEach((point) => {
    if (point.datetime.includes(':')) {
      const hourPart = point.datetime.split(':')[1] ?? '';
      const hour = hourPart ? parseInt(hourPart, 10) : null;

      if (hour !== null && hour % 2 === 0 && !uniqueHours.has(hourPart)) {
        uniqueHours.set(hourPart, point.datetime);
      }
    }
  });

  return Array.from(uniqueHours.values()).sort((a, b) => {
    const hourA = parseInt(a.split(':')[1] ?? '0', 10);
    const hourB = parseInt(b.split(':')[1] ?? '0', 10);
    return hourA - hourB;
  });
};
