import { useHistoricalAirQuality, useHistoricalWeather } from '@/features/devices/api/weatherbit';
import { LinearChartMetrics } from '@/types/LinearChartMetrics';
import { useMemo } from 'react';

interface UseLinearMetricsProps {
  latitude: number;
  longitude: number;
  startDate: `${string}-${string}-${string}`;
  endDate: `${string}-${string}-${string}`;
  granularity: 'hourly' | 'daily';
}

export function useLinearMetrics({
  latitude,
  longitude,
  startDate,
  endDate,
  granularity,
}: UseLinearMetricsProps) {
  const { data: airQualityHistoryData } = useHistoricalAirQuality(
    [latitude, longitude],
    startDate,
    endDate,
  );

  const { data: weatherHistoryData } = useHistoricalWeather(
    [latitude, longitude],
    startDate,
    endDate,
    granularity,
  );

  const metrics: LinearChartMetrics[] = useMemo(
    () => [
      {
        title: 'PM2.5',
        description: 'Normal range: 1–9',
        data: airQualityHistoryData?.data ?? [],
        referralValue: 10,
        valueKey: 'pm25',
      },
      {
        title: 'CO2',
        description: 'Normal range: < 400',
        data: airQualityHistoryData?.data ?? [],
        referralValue: 400,
        valueKey: 'co',
      },
      {
        title: 'Temperature',
        description: 'Normal range: 15–25',
        data: weatherHistoryData?.data ?? [],
        referralValue: 10,
        valueKey: 'temp',
      },
      {
        title: 'Humidity',
        description: 'Normal range: 30–80',
        data: weatherHistoryData?.data ?? [],
        referralValue: 70,
        valueKey: 'rh',
      },
    ],
    [airQualityHistoryData?.data, weatherHistoryData?.data],
  );

  return {
    metrics,
    airQualityHistoryData,
    weatherHistoryData,
  };
}
