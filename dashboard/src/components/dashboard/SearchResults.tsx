import { Widget } from "@/types/dashboard";
import { WidgetCard } from "./WidgetCard";

interface SearchResultsProps {
  widgets: Widget[];
  searchQuery: string;
  onRemoveWidget: (categoryId: string, widgetId: string) => void;
  dashboardData: any;
}

export function SearchResults({ widgets, searchQuery, onRemoveWidget, dashboardData }: SearchResultsProps) {
  if (!searchQuery.trim()) {
    return null;
  }

  const findWidgetCategory = (widgetId: string) => {
    return dashboardData.categories.find((category: any) => 
      category.widgets.some((widget: Widget) => widget.id === widgetId)
    );
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Search Results ({widgets.length} {widgets.length === 1 ? 'widget' : 'widgets'} found)
      </h2>
      
      {widgets.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No widgets found matching "{searchQuery}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {widgets.map((widget) => {
            const category = findWidgetCategory(widget.id);
            return (
              <WidgetCard
                key={widget.id}
                widget={widget}
                onRemove={() => {
                  if (category) {
                    onRemoveWidget(category.id, widget.id);
                  }
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}