import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Widget } from "@/types/dashboard";
import { DonutChart } from "./DonutChart";
import { ProgressChart } from "./ProgressChart";
import { NoDataChart } from "./NoDataChart";

interface WidgetCardProps {
  widget: Widget;
  onRemove: () => void;
}

export function WidgetCard({ widget, onRemove }: WidgetCardProps) {
  const renderChart = () => {
    if (widget.chartType === 'donut' && widget.chartData && widget.total !== undefined) {
      return <DonutChart data={widget.chartData} total={widget.total} />;
    }
    
    if (widget.chartType === 'progress' && widget.chartData && widget.total !== undefined) {
      return <ProgressChart data={widget.chartData} total={widget.total} />;
    }
    
    if (widget.chartType === 'none') {
      return <NoDataChart />;
    }
    
    // Fallback to text display
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-center text-muted-foreground text-sm leading-relaxed">
          {widget.text}
        </p>
      </div>
    );
  };

  return (
    <Card className="relative h-64 p-6 bg-card hover:bg-card-hover transition-colors border border-dashboard-border">
      <Button
        variant="ghost"
        size="icon"
        onClick={onRemove}
        className="absolute top-2 right-2 h-8 w-8 text-muted-foreground hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </Button>
      
      <div className="h-full flex flex-col">
        <h3 className="font-semibold text-card-foreground mb-4">{widget.name}</h3>
        <div className="flex-1">
          {renderChart()}
        </div>
        <div className="mt-2">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded">
            {widget.type}
          </span>
        </div>
      </div>
    </Card>
  );
}