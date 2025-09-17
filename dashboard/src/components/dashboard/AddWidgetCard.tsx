import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface AddWidgetCardProps {
  onAdd: () => void;
}

export function AddWidgetCard({ onAdd }: AddWidgetCardProps) {
  return (
    <Card className="h-64 border-2 border-dashed border-dashboard-border hover:border-primary/50 transition-colors">
      <div className="h-full flex items-center justify-center">
        <Button
          variant="ghost"
          onClick={onAdd}
          className="flex flex-col items-center space-y-2 text-muted-foreground hover:text-primary"
        >
          <Plus className="h-8 w-8" />
          <span className="text-sm font-medium">Add Widget</span>
        </Button>
      </div>
    </Card>
  );
}