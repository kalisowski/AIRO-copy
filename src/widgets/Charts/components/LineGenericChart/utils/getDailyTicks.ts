import { HistoricalAirQualityDataPoint } from '@/features/devices/types/AirQualityData';
import { HistoricalWeatherDataPoint } from '@/features/devices/types/WeatherData';

/**
 *  Gets daily ticks from the data.
 *  This function extracts unique days from the provided data points and returns them as an array of strings.
 * @param data An array of historical data points, which can be either air quality or weather data.
 * @returns An array of unique daily ticks.
 */
export const getDailyTicks = (
  data: HistoricalAirQualityDataPoint[] | HistoricalWeatherDataPoint[],
) => {
  const uniqueDays = new Map<string, string>();

  data.forEach((point) => {
    const datePart = point.datetime.split(':')[0];

    if (datePart && !uniqueDays.has(datePart)) {
      uniqueDays.set(datePart, point.datetime);
    }
  });

  return Array.from(uniqueDays.values()).sort((a, b) => {
    const dateA = new Date(a.split(':')[0] ?? '');
    const dateB = new Date(b.split(':')[0] ?? '');
    return dateA.getTime() - dateB.getTime();
  });
};
