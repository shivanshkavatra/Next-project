// components/types.ts

export type FilterType = 'Select' | 'MultiSelect' | 'Date' | 'DateRange' | 'Search' | 'SearchableSelect';

export interface FilterOption {
  label: string;
  value: string | number;
}

export interface FilterConfigItem {
  type: FilterType;
  key: string;
  label: string;
  placeholder?: string;
  options?: FilterOption[];
  // New optional prop to disable interaction
  disabled?: boolean;
}

export interface FilterState {
  [key: string]: any;
}

// --- NEW DASHBOARD TYPES ---

export interface TableColumn<T = any> {
  id: string;        // Unique identifier for the column
  label: string;     // Header label
  align?: "left" | "right" | "center";
  
  // OPTION 1: Direct key access (e.g. 'qty')
  key?: keyof T;     
  
  // OPTION 2: Custom render function for complex cells (e.g. currency formatting)
  render?: (row: T) => React.ReactNode; 
}

export interface DashboardCardProps<T = any> {
  title: string;
  icon: React.ReactNode;
  mainValue: string | number;
  trend?: {
    value: number | string;
    isUp: boolean; 
    label: string;
  };
  
  // Data props
  data: T[];
  columns: TableColumn<T>[];
  footer?: (string | number | React.ReactNode)[]; // Optional footer row
}