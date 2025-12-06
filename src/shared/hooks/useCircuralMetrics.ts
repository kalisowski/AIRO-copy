import { useAirQuality, useWeather } from '@/features/devices/api/weatherbit';
import { extractGraphMetrics } from '@/shared/utils/extractGraphMetrics';
import { CircuralChartMetrics } from '@/types/CircuralChartMetrics';
import { useMemo } from 'react';

interface UseCircularMetricsProps {
  latitude: number;
  longitude: number;
}

export function useCircularMetrics({ latitude, longitude }: UseCircularMetricsProps) {
  const { data: airQualityData } = useAirQuality([latitude, longitude]);
  const { data: weatherData } = useWeather([latitude, longitude]);

  const { pm25, co2, humidity, temperature } = extractGraphMetrics({
    weatherData,
    airQualityData,
  });

  const circularMetrics: CircuralChartMetrics[] = useMemo(
    () => [
      { title: 'PM2.5', description: 'Normal range: 1–9', rating: pm25, maxValue: 30 },
      {
        title: 'CO2',
        description: 'Normal range: < 400',
        rating: Number(co2.toFixed(2)),
        maxValue: 1000,
      },
      {
        title: 'Temperature',
        description: 'Normal range: 15–25',
        rating: Number(temperature.split(' ')[0]),
        maxValue: 35,
      },
      {
        title: 'Humidity',
        description: 'Normal range: 30–80',
        rating: Number(humidity.split(' ')[0]),
        maxValue: 100,
      },
    ],
    [pm25, co2, humidity, temperature],
  );

  return {
    circularMetrics,
    airQualityData,
    weatherData,
  };
}
