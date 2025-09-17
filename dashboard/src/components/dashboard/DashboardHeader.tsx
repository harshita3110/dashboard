import { Search, Plus, MoreHorizontal, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface DashboardHeaderProps {
  onAddWidget: () => void;
  onSearch: (query: string) => void;
}

export function DashboardHeader({ onAddWidget, onSearch }: DashboardHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <header className="bg-card border-b border-dashboard-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <nav className="flex items-center space-x-2 text-sm">
            <span className="text-muted-foreground">Home</span>
            <span className="text-muted-foreground">›</span>
            <span className="text-foreground font-medium">Dashboard V2</span>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search anything..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pl-10 w-80 bg-background border-dashboard-border"
            />
          </div>
          
          <Button 
            onClick={onAddWidget}
            className="bg-primary hover:bg-primary-hover text-primary-foreground"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Widget
          </Button>
          
          <Button variant="outline" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
          
          <Button variant="outline" className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>Last 2 days</span>
          </Button>
        </div>
      </div>
      
      <div className="mt-6">
        <h1 className="text-2xl font-bold text-foreground">CNAPP Dashboard</h1>
      </div>
    </header>
  );
}