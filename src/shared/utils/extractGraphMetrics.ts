import { AirQualityData } from '@/features/devices/types/AirQualityData';
import { WeatherData } from '@/features/devices/types/WeatherData';

interface extractGraphMetricsProps {
  weatherData: WeatherData | undefined;
  airQualityData: AirQualityData | undefined;
}

export const extractGraphMetrics = ({ weatherData, airQualityData }: extractGraphMetricsProps) => {
  return {
    pm25: airQualityData?.data[0]?.pm25 ?? 0,
    co2: airQualityData?.data[0]?.co ?? 0,
    pres: weatherData?.data[0]?.pres ?? 0,
    humidity: `${String(weatherData?.data[0]?.rh ?? 0)} %`,
    temperature: `${String(weatherData?.data[0]?.temp ?? 0)} °C`,
  };
};
