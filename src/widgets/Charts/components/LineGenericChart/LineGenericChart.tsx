import { HistoricalAirQualityDataPoint } from '@/features/devices/types/AirQualityData';
import { HistoricalWeatherDataPoint } from '@/features/devices/types/WeatherData';
import { cn } from '@/lib/utils';
import { CSSProperties } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { generateTickValues } from './utils/generateTickValues';
import { getDailyTicks } from './utils/getDailyTicks';
import { getHourlyTicks } from './utils/getHourlyTicks';
import { getOptimalHeight } from './utils/getOptimalHeight';
import { tickDateFormatter } from './utils/tickDateFormatter';

interface LineGenericChartProps {
  referralValue?: number;
  data: HistoricalAirQualityDataPoint[] | HistoricalWeatherDataPoint[];
  valueKey: keyof HistoricalAirQualityDataPoint | keyof HistoricalWeatherDataPoint;
  timeGranularity: 'hourly' | 'daily';
  graphColor?: string;
  className?: string;
  style?: CSSProperties;
}

function LineGenericChart({
  data,
  valueKey,
  timeGranularity,
  style,
  referralValue = 10,
  graphColor = '#82ca9d',
  className = '',
}: LineGenericChartProps) {
  const maxValue = Math.max(...data.map((item) => item[valueKey as keyof typeof item] as number));
  const minValue = Math.min(...data.map((item) => item[valueKey as keyof typeof item] as number));
  const chartHeight = getOptimalHeight(maxValue);

  return (
    <div className={cn(`h-full w-full`, className)} style={{ ...style }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 5, left: 12, bottom: 12 }}>
          <CartesianGrid stroke={'#747D88'} horizontal={true} vertical={false} />
          <XAxis
            dataKey="datetime"
            reversed={timeGranularity === 'daily'}
            tick={{ fill: '#9CA3AF' }}
            fontSize={5}
            ticks={timeGranularity === 'hourly' ? getHourlyTicks(data) : getDailyTicks(data)}
            tickFormatter={(value: string) => tickDateFormatter(value, timeGranularity)}
            height={1}
            padding={{ left: 5, right: 5 }}
            interval={0}
          />
          <YAxis
            domain={[0, chartHeight]}
            ticks={generateTickValues(chartHeight, minValue < 0 ? minValue - 10 : 0)}
            tickSize={1}
            fontSize={5}
            tick={{ fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            width={1}
            interval={0}
          />
          <Line
            dot={false}
            legendType="line"
            type="natural"
            dataKey={valueKey}
            stroke={graphColor}
            strokeWidth={1}
            isAnimationActive={false}
          />
          <ReferenceLine y={referralValue} stroke="white" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--color-background-default)',
              border: 'none',
              borderRadius: '4px',
              color: '#FFF',
              fontSize: '12px',
            }}
            formatter={(value: number) => [String(value), valueKey]}
            labelFormatter={(label: string) => tickDateFormatter(label, timeGranularity, true)}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LineGenericChart;
