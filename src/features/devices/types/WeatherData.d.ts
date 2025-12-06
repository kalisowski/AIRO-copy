import { LocationMetadata } from './LocationMetadata';

interface BaseWeatherMeasurement {
  clouds: number;
  datetime: string;
  dewpt: number;
  dhi: number;
  dni: number;
  ghi: number;
  precip: number;
  pres: number;
  rh: number;
  slp: number;
  solar_rad: number;
  temp: number;
  ts: number;
  wind_dir: number;
  wind_spd: number;
}

export interface WeatherDataPoint extends BaseWeatherMeasurement {
  wind_cdir: string;
  pod: string;
  lon: number;
  ob_time: string;
  vis: number;
  gust: number;
  wind_cdir_full: string;
  app_temp: number;
  h_angle: number;
  weather: {
    icon: string;
    code: number;
    description: string;
  };
  uv: number;
  aqi: number;
  station: string;
  sources: string[];
  elev_angle: number;
  city_name: string;
  sunrise: string;
  sunset: string;
  lat: number;
}

export interface HistoricalWeatherDataPoint extends BaseWeatherMeasurement {
  max_dhi: number;
  max_dni: number;
  max_ghi: number;
  max_temp: number;
  max_temp_ts: number;
  max_uv: number;
  max_wind_dir: number;
  max_wind_spd: number;
  max_wind_spd_ts: number;
  min_temp: number;
  min_temp_ts: number;
  precip_gpm: number;
  revision_status: string;
  snow: number;
  snow_depth: number | null;
  t_dhi: number;
  t_dni: number;
  t_ghi: number;
  t_solar_rad: number;
  wind_gust_spd: number;
  timestamp_local?: string;
  timestamp_utc?: string;
}

export interface WeatherData extends LocationMetadata {
  data: WeatherDataPoint[];
  count: number;
}

export interface HistoricalWeatherData extends LocationMetadata {
  city_id: string;
  data: HistoricalWeatherDataPoint[];
  sources: string[];
  station_id: string;
}

/**
 * Weather date format: YYYY-MM-DD or YYYY-MM-DD:HH
 */
export type WeatherDateFormat =
  | `${string}-${string}-${string}`
  | `${string}-${string}-${string}:${string}`;
