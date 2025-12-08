import { AgingData, TableColumn } from "@/src/types";
import { FilterConfigItem } from "@/src/types";

export const summaryData: AgingData[] = [
  {
    label: "BO Line",
    days0_7: "12,000",
    days8_15: "8,000",
    days16_30: "5,000",
    days30_45: "3,000",
    daysOver45: "1,800",
    total: "29,800",
  },
  {
    label: "BO Value",
    days0_7: "10 Lakh",
    days8_15: "3 Lakh",
    days16_30: "4 Lakh",
    days30_45: "1 Lakh",
    daysOver45: "12 Lakh",
    total: "30 Lakh",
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
        ],
      },
      { label: "BO Percentage", value: "BO Percentage" },
      { label: "No. Of Total Items", value: "No. Of Total Items" },
      { label: "BO Quantity", value: "BO Quantity" },
    ],
  },
  {
    type: "MultiSelect",
    key: "suppliers",
    label: "Suppliers",
    options: [
      { label: "Filter (1)", value: "filter1" },
      { label: "Filter (2)", value: "filter2" },
      { label: "Filter (3)", value: "filter3" },
      { label: "Filter (4)", value: "filter4" },
      { label: "Filter (5)", value: "filter5" },
      { label: "Filter (6)", value: "filter6" },
      { label: "Filter (7)", value: "filter7" },
      { label: "Filter (8)", value: "filter8" },
      { label: "Filter (9)", value: "filter9" },
      { label: "Filter (10)", value: "filter10" },
      { label: "Filter (11)", value: "filter11" },
      { label: "Filter (12)", value: "filter12" },
      { label: "Filter (13)", value: "filter13" },
      { label: "Filter (14)", value: "filter14" },
      { label: "Filter (15)", value: "filter15" },
    ],
  },
  {
    type: "MultiSelect",
    key: "buyer",
    label: "Buyer",
    options: [
      { label: "Something (1)", value: "something1" },
      { label: "Something (2)", value: "something2" },
      { label: "Something (3)", value: "something3" },
      { label: "Something (4)", value: "something4" },
      { label: "Something (5)", value: "something5" },
      { label: "Something (6)", value: "something6" },
      { label: "Something (7)", value: "something7" },
      { label: "Something (8)", value: "something8" },
      { label: "Something (9)", value: "something9" },
      { label: "Something (10)", value: "something10" },
      { label: "Something (11)", value: "something11" },
      { label: "Something (12)", value: "something12" },
      { label: "Something (13)", value: "something13" },
      { label: "Something (14)", value: "something14" },
      { label: "Something (15)", value: "something15" },
    ],
  },
];
