import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { DashboardContextType, DashboardData, Widget } from '@/types/dashboard';
import { initialDashboardData } from '@/data/initialData';

type DashboardAction =
  | { type: 'ADD_WIDGET'; payload: { categoryId: string; widget: Omit<Widget, 'id'> } }
  | { type: 'REMOVE_WIDGET'; payload: { categoryId: string; widgetId: string } };

function dashboardReducer(state: DashboardData, action: DashboardAction): DashboardData {
  switch (action.type) {
    case 'ADD_WIDGET': {
      const { categoryId, widget } = action.payload;
      const newWidget: Widget = {
        ...widget,
        id: `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === categoryId
            ? { ...category, widgets: [...category.widgets, newWidget] }
            : category
        )
      };
    }
    case 'REMOVE_WIDGET': {
      const { categoryId, widgetId } = action.payload;
      return {
        ...state,
        categories: state.categories.map(category =>
          category.id === categoryId
            ? { ...category, widgets: category.widgets.filter(w => w.id !== widgetId) }
            : category
        )
      };
    }
    default:
      return state;
  }
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [dashboardData, dispatch] = useReducer(dashboardReducer, initialDashboardData);

  const addWidget = (categoryId: string, widget: Omit<Widget, 'id'>) => {
    dispatch({ type: 'ADD_WIDGET', payload: { categoryId, widget } });
  };

  const removeWidget = (categoryId: string, widgetId: string) => {
    dispatch({ type: 'REMOVE_WIDGET', payload: { categoryId, widgetId } });
  };

  const getAllWidgets = (): Widget[] => {
    return dashboardData.categories.flatMap(category => category.widgets);
  };

  const searchWidgets = (query: string): Widget[] => {
    if (!query.trim()) return getAllWidgets();
    
    const lowercaseQuery = query.toLowerCase();
    return getAllWidgets().filter(widget =>
      widget.name.toLowerCase().includes(lowercaseQuery) ||
      widget.text.toLowerCase().includes(lowercaseQuery)
    );
  };

  const value: DashboardContextType = {
    dashboardData,
    addWidget,
    removeWidget,
    searchWidgets,
    getAllWidgets
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}