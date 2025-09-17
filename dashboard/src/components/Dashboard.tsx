import { useState } from "react";
import { DashboardProvider, useDashboard } from "@/context/DashboardContext";
import { DashboardHeader } from "./dashboard/DashboardHeader";
import { CategorySection } from "./dashboard/CategorySection";
import { SearchResults } from "./dashboard/SearchResults";
import { AddWidgetModal } from "./dashboard/AddWidgetModal";

function DashboardContent() {
  const { dashboardData, addWidget, removeWidget, searchWidgets } = useDashboard();
  const [searchQuery, setSearchQuery] = useState("");
  const [isGlobalModalOpen, setIsGlobalModalOpen] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

  const searchResults = searchQuery.trim() ? searchWidgets(searchQuery) : [];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddWidget = () => {
    // For global add widget, we'll use the first category as default
    setSelectedCategoryId(dashboardData.categories[0]?.id || "");
    setIsGlobalModalOpen(true);
  };

  const handleGlobalAddWidget = (widget: { name: string; text: string; type: 'CSPM' | 'CWPP' | 'Image' | 'Registry' }) => {
    if (selectedCategoryId) {
      addWidget(selectedCategoryId, widget);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader 
        onAddWidget={handleAddWidget}
        onSearch={handleSearch}
      />
      
      <main className="px-6 py-6">
        {searchQuery.trim() ? (
          <SearchResults
            widgets={searchResults}
            searchQuery={searchQuery}
            onRemoveWidget={removeWidget}
            dashboardData={dashboardData}
          />
        ) : (
          <div className="space-y-8">
            {dashboardData.categories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                onRemoveWidget={(widgetId) => removeWidget(category.id, widgetId)}
                onAddWidget={(widget) => addWidget(category.id, widget)}
              />
            ))}
          </div>
        )}
      </main>

      <AddWidgetModal
        isOpen={isGlobalModalOpen}
        onClose={() => setIsGlobalModalOpen(false)}
        onAddWidget={handleGlobalAddWidget}
        categoryId={selectedCategoryId}
      />
    </div>
  );
}

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}