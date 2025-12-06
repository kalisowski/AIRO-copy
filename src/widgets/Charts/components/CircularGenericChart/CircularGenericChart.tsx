import { cn } from '@/lib/utils';
import { getCO2RatingColor } from '@/shared/utils/getRatingColor';
import { Cell, Label, Pie, PieChart, PieProps } from 'recharts';

interface CircularGenericChartProps extends Partial<Omit<PieProps, 'ref'>> {
  rating: number;
  maxValue?: number;
  emptyColor?: string;
  className?: string;
  displayLabel?: boolean;
  width?: number;
  height?: number;
}

/**
 * A custom circular chart component that displays a rating value.
 * It uses the Recharts library to create a pie chart with two segments: filled and empty.
 * By default, it shows the rating value in the center of the chart.
 * The label can be hidden by setting the `displayLabel` prop to false.
 * A custom label can be passed as children to the component.
 */
function CircularGenericChart({
  rating,
  maxValue = 10,
  innerRadius = 45,
  outerRadius = 55,
  startAngle = 90,
  endAngle = -270,
  emptyColor = 'var(--color-background-dark)',
  displayLabel = true,
  className,
  children,
  ...props
}: CircularGenericChartProps) {
  const chartData = [
    { name: 'Filled', value: rating },
    { name: 'Empty', value: rating > maxValue ? 0 : maxValue - rating },
  ];

  const ratingColor = getCO2RatingColor(rating);

  return (
    <div className={cn('relative flex items-center justify-center', className)}>
      <PieChart className="outline-none" width={110} height={110}>
        <Pie
          {...props}
          data={chartData}
          cx={50}
          cy={50}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={0}
          dataKey="value"
          strokeWidth={0}
        >
          <Cell
            style={{ outline: 'none', filter: `drop-shadow(0px 5px 2px #00000046)` }}
            fill={ratingColor}
          />

          <Cell
            style={{ outline: 'none', filter: `drop-shadow(0px 5px 2px #00000046` }}
            fill={emptyColor}
          />
          {displayLabel && (
            <Label fontSize={30} fill="white" position={'center'}>
              {rating}
            </Label>
          )}
        </Pie>
      </PieChart>
      <div className="absolute">{children}</div>
    </div>
  );
}

export default CircularGenericChart;
