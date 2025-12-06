import { extractGraphMetrics } from '@/shared/utils/extractGraphMetrics';
import CircularGenericChart from '@/widgets/Charts/components/CircularGenericChart/CircularGenericChart';
import { Loader2, MapPin, Pencil } from 'lucide-react';
import { ElementType } from 'react';
import { useAirQuality, useWeather } from '../../api/weatherbit';
import { DeviceType } from '../../types/DeviceType';
import MetricTile from './components/MetricTile/MetricTile';

interface AirConditionerCardProps {
  device: DeviceType;
  showDetailsButton?: boolean;
  onClick?: () => void;
  ActionIcon?: ElementType;
}

function AirConditionerCard({
  device,
  showDetailsButton,
  onClick,
  ActionIcon,
}: AirConditionerCardProps) {
  const position = [device.location.latitude, device.location.longitude] as [number, number];
  const {
    data: airQualityData,
    error: airQualityError,
    isLoading: isAQLoading,
  } = useAirQuality(position);
  const { data: weatherData, error: weatherError, isLoading: isWLoading } = useWeather(position);

  const { pm25, co2, pres, humidity, temperature } = extractGraphMetrics({
    weatherData,
    airQualityData,
  });

  if (isAQLoading || isWLoading) {
    return (
      <div className="bg-background-light shadow-background-dark relative h-full w-full py-5 text-white shadow-lg">
        <div className="flex h-full w-full items-center justify-center">
          <Loader2 className="h-18 w-18 animate-spin text-gray-300" />
        </div>
      </div>
    );
  }

  if (airQualityError || weatherError) {
    return (
      <div className="bg-background-light h-full w-full py-5 text-white shadow-lg">
        <div className="flex h-full w-full items-center justify-center text-center">
          Failed to fetch sensor data. Please try again later.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background-light relative h-full w-full pt-4 pb-4 text-white shadow-lg">
      <div className="flex gap-7 pl-4">
        <div className="relative mt-1.5 flex items-center justify-center">
          <CircularGenericChart
            className="h-17.25 w-17.25"
            maxValue={35}
            rating={pm25}
            displayLabel={false}
          >
            <div className="flex flex-col items-center justify-center">
              <div className="text-xs">{pm25}</div>
              <div className="text-grey-4 text-xs">PM2.5</div>
            </div>
          </CircularGenericChart>
        </div>

        <div className="flex flex-col gap-2">
          <div className="text-center text-xl font-bold">Air Conditioner</div>
          <div className="flex items-center gap-1.5">
            <MapPin className="min-w-3" size={12} />
            <p className="text-grey-4">{device.location.address}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Pencil className="min-w-3" size={12} />
            <p className="text-grey-4">{device.description}</p>
          </div>
        </div>
      </div>

      <div className="scrollbar-hidden mt-3 flex w-full gap-3.5 overflow-scroll px-4">
        <MetricTile title={'CO2'} value={co2} />
        <MetricTile title={'Temp'} value={temperature} />
        <MetricTile title={'Pressure'} value={pres} />
        <MetricTile title={'Humidity'} value={humidity} />
      </div>

      {showDetailsButton && (
        <button
          type="button"
          className="w-full rounded border border-gray-600 py-2 text-center text-gray-300 transition hover:bg-gray-700"
        >
          More details
        </button>
      )}

      {onClick && ActionIcon && (
        <button onClick={onClick} type="button" className="absolute top-1.5 right-1.5">
          <ActionIcon size={16} />
        </button>
      )}
    </div>
  );
}

export default AirConditionerCard;
