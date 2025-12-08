import React from "react";

// --- FILTER TYPES ---
export type FilterType =
  | "Select"
  | "MultiSelect"
  | "Date"
  | "DateRange"
  | "Search"
  | "SearchableSelect"
  | "RadioSelect"
  | "IconSelect";

export interface FilterOption {
  label: string | React.ReactNode;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  subOptions?: FilterOption[];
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
export type TableVariant = "simple" | "summary";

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

export interface AgingData {
  label: string;
  days0_7: string;
  days8_15: string;
  days16_30: string;
  days30_45: string;
  daysOver45: string;
  total: string;
}

export interface OrderStats {
  label: string;
  value: string;
  count: number;
  qty: number;
}


export interface FilterProps {
  filterConfig: FilterConfigItem[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  maxInline?: number;
  showOverflowButton?: boolean;
  showNum: boolean;
  maxSelection?: number;
  topN?: number;
}