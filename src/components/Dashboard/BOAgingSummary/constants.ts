import { FilterConfigItem, TableColumn } from "@/src/types";
import { AgingData } from "@/src/types";

export const summaryData: AgingData[] = [
  { 
    label: "BO Line", 
    days0_7: "12,000", 
    days8_15: "8,000", 
    days16_30: "5,000", 
    days30_45: "3,000", 
    daysOver45: "1,800", 
    total: "29,800" 
  },
  { 
    label: "BO Value", 
    days0_7: "10 Lakh", 
    days8_15: "3 Lakh", 
    days16_30: "4 Lakh", 
    days30_45: "1 Lakh", 
    daysOver45: "12 Lakh", 
    total: "30 Lakh" 
  },
];

export const summaryColumns: TableColumn<AgingData>[] = [
  { id: "label", label: "Aging (In Days)", key: "label", align: "left" },
  { id: "0-7", label: "0-7 Days", key: "days0_7", align: "left" },
  { id: "8-15", label: "8-15 Days", key: "days8_15", align: "left" },
  { id: "16-30", label: "16-30 Days", key: "days16_30", align: "left" },
  { id: "30-45", label: "30-45 Days", key: "days30_45", align: "left" },
  { id: "45+", label: "> 45 Days", key: "daysOver45", align: "left" },
  { id: "total", label: "Total", key: "total", align: "left" },
];

// --- FILTER CONFIGURATION ---
export const SUMMARY_FILTERS: FilterConfigItem[] = [
  {
    type: "RadioSelect",
    key: "kpi",
    label: "Select KPI",
    options: [
      { 
        label: "BO Value", 
        value: "BO Value",
        // @ts-ignore: assuming type extension for demo
        subOptions: [
          { label: "Lakh", value: "Lakh" },
          { label: "Million", value: "Million" },
          { label: "Crore", value: "Crore" },
        ]
      },
      { label: "BO Percentage", value: "BO Percentage" },
      { label: "No. Of Total Items", value: "No. Of Total Items" },
      { label: "BO Quantity", value: "BO Quantity" },
    ],
  },
  {
    type: "Select",
    key: "customFilter",
    label: "Filter",
    options: [
      { label: "Filter (1)", value: "filter1" },
      { label: "Filter (2)", value: "filter2" },
    ],
  },
];
