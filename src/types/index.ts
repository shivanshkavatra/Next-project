// components/Filter/types.ts
export type FilterType = 'Select' | 'Date' | 'Search';

export interface FilterOption {
  label: string;
  value: string | number;
}

export interface FilterConfigItem {
  type: FilterType;
  key: string;
  label: string;
  // Options can be simple strings or object {label, value}
  options?: (string | FilterOption)[]; 
}

export interface FilterState {
  [key: string]: any;
}