interface MetricTileProps {
  title: string;
  value: number | string;
}

function MetricTile({ title, value }: MetricTileProps) {
  return (
    <div className="min-h-13.5 min-w-24.5 rounded border-[1.5px] border-green-600 bg-gray-800 px-2 py-0.5">
      <div className="text-base text-gray-400">{title}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  );
}

export default MetricTile;
