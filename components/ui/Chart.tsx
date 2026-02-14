type ChartProps = {
  type?: string;
  data?: any;
};

export default function Chart({ type = "bar", data }: ChartProps) {
  return (
    <div className="h-40 bg-gray-100 flex items-center justify-center rounded border">
      <div className="text-center">
        <div className="text-sm text-gray-500">Chart Placeholder</div>
        <div className="text-xs text-gray-400 mt-1">Type: {type}</div>
      </div>
    </div>
  );
}
