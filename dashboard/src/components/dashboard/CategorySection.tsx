import { useState } from "react";
import { Category } from "@/types/dashboard";
import { WidgetCard } from "./WidgetCard";
import { AddWidgetCard } from "./AddWidgetCard";
import { AddWidgetModal } from "./AddWidgetModal";

interface CategorySectionProps {
  category: Category;
  onRemoveWidget: (widgetId: string) => void;
  onAddWidget: (widget: { name: string; text: string; type: 'CSPM' | 'CWPP' | 'Image' | 'Registry' }) => void;
}

export function CategorySection({ category, onRemoveWidget, onAddWidget }: CategorySectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        {category.name}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.widgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            widget={widget}
            onRemove={() => onRemoveWidget(widget.id)}
          />
        ))}
        
        <AddWidgetCard onAdd={() => setIsModalOpen(true)} />
      </div>

      <AddWidgetModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddWidget={onAddWidget}
        categoryId={category.id}
      />
    </section>
  );
}