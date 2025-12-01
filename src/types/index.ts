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