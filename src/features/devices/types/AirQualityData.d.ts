import { LocationMetadata } from './LocationMetadata';

interface BaseAirQualityMeasurement {
  aqi: number;
  co: number;
  no2: number;
  o3: number;
  pm10: number;
  pm25: number;
  so2: number;
}

export interface AirQualityDataPoint extends BaseAirQualityMeasurement {
  mold_level: number;
  pollen_level_grass: number;
  pollen_level_tree: number;
  pollen_level_weed: number;
  predominant_pollen_type: string;
}

export interface HistoricalAirQualityDataPoint extends BaseAirQualityMeasurement {
  datetime: string;
  timestamp_local: string;
  timestamp_utc: string;
  ts: number;
}

export interface AirQualityResponse extends LocationMetadata {
  data: BaseAirQualityMeasurement[];
}

export interface AirQualityData extends LocationMetadata {
  data: AirQualityDataPoint[];
}

export interface HistoricalAirQualityData extends LocationMetadata {
  data: HistoricalAirQualityDataPoint[];
}

/**
 * Air quality date format: YYYY-MM-DD
 */
export type AirQualityDateFormat = `${string}-${string}-${string}`;
