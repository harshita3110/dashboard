import { ChartData } from '@/types/dashboard';

interface ProgressChartProps {
  data: ChartData[];
  total: number;
}

export function ProgressChart({ data, total }: ProgressChartProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-foreground">{total}</span>
        <span className="text-sm text-muted-foreground">Total Vulnerabilities</span>
      </div>
      
      <div className="relative h-4 bg-muted rounded-full overflow-hidden">
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const previousPercentage = data.slice(0, index).reduce((acc, curr) => acc + (curr.value / total) * 100, 0);
          
          return (
            <div
              key={index}
              className="absolute top-0 h-full"
              style={{
                backgroundColor: item.color,
                left: `${previousPercentage}%`,
                width: `${percentage}%`
              }}
            />
          );
        })}
      </div>
      
      <div className="flex flex-wrap gap-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-sm text-foreground">{item.name} ({item.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
}