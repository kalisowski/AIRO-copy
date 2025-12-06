import CircularGenericChart from '@/widgets/Charts/components/CircularGenericChart/CircularGenericChart';

interface CircuralGraphCardProps {
  title: string;
  description: string;
  maxValue: number;
  rating: number;
}

export default function CircuralGraphCard({
  title,
  description,
  maxValue,
  rating,
}: CircuralGraphCardProps) {
  return (
    <div className="bg-background-light shadow-card flex h-39 w-39 flex-col items-center justify-center gap-3 rounded-sm p-2">
      <div className="text-center">
        <p className="">{title}</p>
        <p className="text-grey-4 text-sm">{description}</p>
      </div>
      <CircularGenericChart
        className="h-20 w-20"
        maxValue={maxValue}
        rating={rating}
        displayLabel={false}
        startAngle={220}
        endAngle={-40}
      >
        <div className="flex flex-col items-center justify-center">
          <div className="text-lg">{rating}</div>
        </div>
      </CircularGenericChart>
    </div>
  );
}
