import LineGenericChart from '@/widgets/Charts/components/LineGenericChart/LineGenericChart';
import { HistoricalAirQualityDataPoint } from '../../types/AirQualityData';
import { HistoricalWeatherDataPoint } from '../../types/WeatherData';

interface LinearGraphCardProps {
  title: string;
  description: string;
  data: HistoricalAirQualityDataPoint[] | HistoricalWeatherDataPoint[];
  valueKey: keyof HistoricalAirQualityDataPoint | keyof HistoricalWeatherDataPoint;
  timeGranularity: 'hourly' | 'daily';
  graphColor?: string;
  referralValue?: number;
}

function LinearGraphCard({
  data,
  valueKey,
  title,
  description,
  timeGranularity,
  graphColor = '#FF5C00',
  referralValue = 10,
}: LinearGraphCardProps) {
  return (
    <div className="bg-background-light shadow-card flex h-39 w-39 flex-col gap-3 rounded-sm p-3">
      <div className="flex flex-col gap-1">
        <p className="text-sm leading-3.5 font-bold text-white">{title}</p>
        <p className="text-grey-4 text-xs leading-3">{description}</p>
      </div>
      <LineGenericChart
        className="h-22 w-33"
        referralValue={referralValue}
        data={data}
        valueKey={valueKey}
        graphColor={graphColor}
        timeGranularity={timeGranularity}
      />
    </div>
  );
}

export default LinearGraphCard;
