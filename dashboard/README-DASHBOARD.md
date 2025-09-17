# CNAPP Dashboard - Dynamic Widget Management

A professional security dashboard with dynamic widget management capabilities, built with React, TypeScript, and Tailwind CSS.

## Features

✅ **Dynamic Widget Management**
- Add and remove widgets from categories dynamically
- Organized by security categories (CSPM Executive Dashboard, CWPP Dashboard, Registry Scan)
- Real-time state management with React Context

✅ **Widget Categories**
- **CSPM Executive Dashboard**: Cloud security posture management widgets
- **CWPP Dashboard**: Cloud workload protection platform widgets  
- **Registry Scan**: Container registry scanning widgets

✅ **Add Widget Functionality**
- Modal interface with tabbed categories (CSPM, CWPP, Image, Ticket)
- Pre-defined widgets with checkboxes for easy selection
- Custom widget creation with name and content fields
- Category-specific widget filtering

✅ **Search Functionality**  
- Global search across all widgets
- Real-time search results with highlighting
- Search by widget name or content

✅ **Professional UI/UX**
- Clean, modern dashboard design inspired by security platforms
- Responsive grid layout for optimal viewing on all devices
- Hover effects and smooth transitions
- Professional color scheme with light/dark mode support

✅ **State Management**
- React Context API with useReducer for scalable state management
- Persistent widget additions and removals
- Type-safe operations with TypeScript

## Technology Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui component library
- **State Management**: React Context API + useReducer
- **Build Tool**: Vite
- **Routing**: React Router DOM

## JSON Data Structure

The application uses a flexible JSON structure for dashboard configuration:

```json
{
  "categories": [
    {
      "id": "cspm-executive",
      "name": "CSPM Executive Dashboard", 
      "widgets": [
        {
          "id": "cloud-accounts",
          "name": "Cloud Accounts",
          "text": "Total: 2 | Connected: 2 | Not Connected: 0",
          "type": "CSPM"
        }
      ]
    }
  ]
}
```

## How to Run Locally

### Prerequisites
- Node.js 18+ and npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))

### Installation Steps

```bash
# 1. Clone the repository
git clone <YOUR_GIT_URL>

# 2. Navigate to project directory
cd <YOUR_PROJECT_NAME>

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev
```

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

## Usage Guide

### Adding Widgets

1. **Via Category**: Click the "Add Widget" button in any category section
2. **Via Header**: Click the main "Add Widget" button in the header
3. **Select Method**: Choose from pre-defined widgets or create custom ones
4. **Tabbed Interface**: Switch between widget types (CSPM, CWPP, Image, Ticket)

### Removing Widgets

- **Individual Removal**: Click the 'X' icon on any widget card
- **Search & Remove**: Use search to find specific widgets and remove them

### Searching Widgets

- Use the search bar in the header to find widgets by name or content
- Search results display in real-time as you type
- Clear search to return to category view

## Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── DashboardHeader.tsx    # Main header with search and actions
│   │   ├── CategorySection.tsx     # Category display with widgets
│   │   ├── WidgetCard.tsx         # Individual widget display
│   │   ├── AddWidgetCard.tsx      # Add widget placeholder
│   │   ├── AddWidgetModal.tsx     # Modal for adding widgets
│   │   └── SearchResults.tsx      # Search results display
│   ├── ui/                        # Reusable UI components (shadcn)
│   └── Dashboard.tsx              # Main dashboard component
├── context/
│   └── DashboardContext.tsx       # State management context
├── data/
│   └── initialData.ts             # Initial dashboard data and available widgets
├── types/
│   └── dashboard.ts               # TypeScript interfaces
└── pages/
    └── Index.tsx                  # Main page component
```

## Customization

### Adding New Widget Types
1. Update the `Widget` type in `src/types/dashboard.ts`
2. Add new widgets to `availableWidgets` in `src/data/initialData.ts`
3. Update the tabs in `AddWidgetModal.tsx`

### Styling Customization
- Modify design tokens in `src/index.css`
- Update Tailwind configuration in `tailwind.config.ts`
- All components use semantic design tokens for consistent theming

### Adding New Categories
Update the `initialDashboardData` in `src/data/initialData.ts` with new category objects.

## Performance Features

- **Efficient Rendering**: Components only re-render when necessary
- **Type Safety**: Full TypeScript coverage prevents runtime errors
- **Optimized Search**: Efficient filtering algorithms for large widget lists
- **Responsive Design**: Mobile-first approach with optimized layouts

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

Built with ❤️ using React, TypeScript, and Tailwind CSS