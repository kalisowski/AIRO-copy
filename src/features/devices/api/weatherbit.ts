import { useQuery } from '@tanstack/react-query';
import ky from 'ky';
import {
  AirQualityData,
  AirQualityDateFormat,
  HistoricalAirQualityData,
} from '../types/AirQualityData';
import { HistoricalWeatherData, WeatherData, WeatherDateFormat } from '../types/WeatherData';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY as string;
const API_URL = import.meta.env.VITE_WEATHER_API_URL as string;

const currentQueryOptions = {
  staleTime: 60 * 60 * 1000,
  gcTime: 60 * 60 * 1000,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  retry: 1,
};

const historicalQueryOptions = {
  staleTime: Infinity,
  gcTime: 7 * 24 * 60 * 60 * 1000,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  retry: 1,
};

/**
 * Fetches weather data for a given position.
 * @param position The latitude and longitude of the location.
 * @returns The weather data for the specified position.
 */
export function useWeather(position: [number, number]) {
  return useQuery({
    queryKey: ['weatherData', position[0], position[1]],
    queryFn: async (): Promise<WeatherData> => {
      const response = await ky<WeatherData>(
        `${API_URL}/current?key=${API_KEY}&lat=${String(position[0])}&lon=${String(position[1])}`,
      );
      return await response.json();
    },
    ...currentQueryOptions,
  });
}

/**
 * Fetches historical weather data for a given position and date range.
 * @param position The latitude and longitude of the location.
 * @param startDate The start date for the historical data (format: YYYY-MM-DD or YYYY-MM-DD:HH).
 * @param endDate The end date for the historical data (format: YYYY-MM-DD or YYYY-MM-DD:HH).
 * @param timeSpan The granularity of the data (hourly, daily, or subhourly).
 * @returns The historical weather data for the specified date range.
 */
export function useHistoricalWeather(
  position: [number, number],
  startDate: WeatherDateFormat,
  endDate: WeatherDateFormat,
  timeSpan: 'hourly' | 'daily' | 'subhourly',
) {
  return useQuery({
    queryKey: ['historicalWeatherData', position[0], position[1], startDate, endDate, timeSpan],
    queryFn: async (): Promise<HistoricalWeatherData> => {
      const response = await ky<HistoricalWeatherData>(
        `${API_URL}/history/${timeSpan}?key=${API_KEY}&lat=${String(position[0])}&lon=${String(position[1])}&start_date=${startDate}&end_date=${endDate}`,
      );
      return await response.json();
    },
    ...historicalQueryOptions,
  });
}

/**
 * Fetches air quality data for a given position.
 * @param position The latitude and longitude of the location.
 * @returns The air quality data for the specified position.
 */
export function useAirQuality(position: [number, number]) {
  return useQuery({
    queryKey: ['airQualityData', position[0], position[1]],
    queryFn: async (): Promise<AirQualityData> => {
      const response = await ky<AirQualityData>(
        `${API_URL}/current/airquality?key=${API_KEY}&lat=${String(position[0])}&lon=${String(position[1])}`,
      );
      return await response.json();
    },
    ...currentQueryOptions,
  });
}

/**
 * Fetches historical air quality data for a given position and date range.
 * @param position The latitude and longitude of the location.
 * @param startDate The start date for the historical data (format: YYYY-MM-DD).
 * @param endDate The end date for the historical data (format: YYYY-MM-DD).
 * @returns The historical air quality data for the specified date range.
 */
export function useHistoricalAirQuality(
  position: [number, number],
  startDate: AirQualityDateFormat,
  endDate: AirQualityDateFormat,
) {
  return useQuery({
    queryKey: ['historicalAirQualityData', position[0], position[1], startDate, endDate],
    queryFn: async (): Promise<HistoricalAirQualityData> => {
      const response = await ky<HistoricalAirQualityData>(
        `${API_URL}/history/airquality/?key=${API_KEY}&lat=${String(
          position[0],
        )}&lon=${String(position[1])}&start_date=${startDate}&end_date=${endDate}`,
      );
      return await response.json();
    },
    ...historicalQueryOptions,
  });
}
