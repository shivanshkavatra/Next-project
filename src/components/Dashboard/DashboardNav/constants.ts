import { FilterConfigItem } from "@/src/types";

// 1. TABS CONFIGURATIO
export const DASHBOARD_TABS = [
  { label: "BO Overview" },
  { label: "SR Overview" },
  { label: "Vendor Dashboard" },
  { label: "Stock Overview" },
];

// 2. FILTER CONFIGURATION
export const DASHBOARD_FILTERS: FilterConfigItem[] = [
  {
    type: "RadioSelect",
    key: "orderType",
    label: "Order Type",
    options: [
      { label: "All", value: "All" },
      { label: "Export", value: "Export" },
      { label: "Domestic", value: "Domestic" },
      { label: "TKML", value: "TKML" },
    ],
  },
  {
    type: "RadioSelect",
    key: "city",
    label: "City",
    options: [
      { label: "Gurugram", value: "Gurugram" },
      { label: "Delhi", value: "Delhi" },
      { label: "Mumbai", value: "Mumbai" },
    ],
  },
  {
    type: "Date",
    key: "date",
    label: "Today (01 Apr 2024)",
    disabled: true,
  },
  {
    type: "MultiSelect",
    key: "status",
    label: "Status",
    options: [
      { label: "Active", value: "active" },
      { label: "Inactive", value: "inactive" },
    ],
  },
];
