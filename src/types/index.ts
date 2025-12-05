import React from "react";

// --- FILTER TYPES ---
export type FilterType = 'Select' | 'MultiSelect' | 'Date' | 'DateRange' | 'Search' | 'SearchableSelect' | 'RadioSelect';

export interface FilterOption {
  label: string;
  value: string | number;
}

export interface FilterConfigItem {
  type: FilterType;
  key: string;
  label: string | React.ReactNode;
  placeholder?: string;
  options?: FilterOption[];
  disabled?: boolean;
}

export interface FilterState {
  [key: string]: any;
}

// --- TABLE TYPES ---
export type TableVariant = 'simple' | 'summary';

export interface TableColumn<T = any> {
  id: string;        
  label: string;     
  align?: "left" | "right" | "center";
  key?: keyof T;     
  render?: (row: T) => React.ReactNode; 
}

export interface GenericTableProps<T = any> {
  data: T[];
  columns: TableColumn<T>[];
  footer?: (string | number | React.ReactNode)[]; 
  variant?: TableVariant; 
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
  data: T[];
  columns: TableColumn<T>[];
  footer?: (string | number | React.ReactNode)[];
}

export interface GraphData {
  name: string;
  boValue: number;
}