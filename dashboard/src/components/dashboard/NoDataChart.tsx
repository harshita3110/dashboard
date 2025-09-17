import { BarChart3 } from "lucide-react";

export function NoDataChart() {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
      <BarChart3 className="h-12 w-12 mb-2" />
      <p className="text-sm">No Graph data available!</p>
    </div>
  );
}