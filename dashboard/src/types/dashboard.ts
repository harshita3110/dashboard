export interface ChartData {
  name: string;
  value: number;
  color: string;
}

export interface Widget {
  id: string;
  name: string;
  text: string;
  type: 'CSPM' | 'CWPP' | 'Image' | 'Registry';
  chartType?: 'donut' | 'progress' | 'none';
  chartData?: ChartData[];
  total?: number;
}

export interface Category {
  id: string;
  name: string;
  widgets: Widget[];
}

export interface DashboardData {
  categories: Category[];
}

export interface DashboardContextType {
  dashboardData: DashboardData;
  addWidget: (categoryId: string, widget: Omit<Widget, 'id'>) => void;
  removeWidget: (categoryId: string, widgetId: string) => void;
  searchWidgets: (query: string) => Widget[];
  getAllWidgets: () => Widget[];
}