import { HistoricalAirQualityDataPoint } from '@/features/devices/types/AirQualityData';
import { HistoricalWeatherDataPoint } from '@/features/devices/types/WeatherData';

export interface LinearChartMetrics {
  title: string;
  description: string;
  data: HistoricalAirQualityDataPoint[] | HistoricalWeatherDataPoint[];
  referralValue: number;
  valueKey: keyof HistoricalAirQualityDataPoint | keyof HistoricalWeatherDataPoint;
}
