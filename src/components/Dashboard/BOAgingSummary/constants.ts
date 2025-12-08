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
      {
        label: "V-ACCESS (INDIA) PRIVATE LIMITED",
        value: "V174",
        subtitle: "V174",
      },
      { label: "JSG INNOTECH PVT LTD", value: "J103", subtitle: "J103" },
      { label: "PP AUTO INNOVATORS", value: "P238", subtitle: "P238" },
      {
        label: "GODREJ CONSUMER PRODUCTS LTD",
        value: "G321",
        subtitle: "G321",
      },
      { label: "CND AUTOMOTIVE LLP", value: "C456", subtitle: "C456" },
      { label: "MAHINDRA & MAHINDRA LTD", value: "M789", subtitle: "M789" },
      { label: "TATA MOTORS LIMITED", value: "T234", subtitle: "T234" },
      { label: "BAJAJ AUTO LIMITED", value: "B567", subtitle: "B567" },
      { label: "HERO MOTOCORP LIMITED", value: "H890", subtitle: "H890" },
      { label: "MARUTI SUZUKI INDIA LTD", value: "M123", subtitle: "M123" },
      { label: "ASHOK LEYLAND LIMITED", value: "A456", subtitle: "A456" },
      { label: "EICHER MOTORS LIMITED", value: "E789", subtitle: "E789" },
      { label: "TVS MOTOR COMPANY", value: "T012", subtitle: "T012" },
      { label: "FORCE MOTORS LIMITED", value: "F345", subtitle: "F345" },
      { label: "ESCORTS LIMITED", value: "E678", subtitle: "E678" },
    ],
  },
  {
    type: "MultiSelect",
    key: "buyer",
    label: "Buyer",
    options: [
      { label: "RAJESH KUMAR", value: "buyer1", subtitle: "EMP001" },
      { label: "PRIYA SHARMA", value: "buyer2", subtitle: "EMP002" },
      { label: "AMIT PATEL", value: "buyer3", subtitle: "EMP003" },
      { label: "SNEHA REDDY", value: "buyer4", subtitle: "EMP004" },
      { label: "VIKRAM SINGH", value: "buyer5", subtitle: "EMP005" },
      { label: "ANITA DESAI", value: "buyer6", subtitle: "EMP006" },
      { label: "RAHUL VERMA", value: "buyer7", subtitle: "EMP007" },
      { label: "KAVITA NAIR", value: "buyer8", subtitle: "EMP008" },
      { label: "SURESH GUPTA", value: "buyer9", subtitle: "EMP009" },
      { label: "MEERA IYER", value: "buyer10", subtitle: "EMP010" },
      { label: "ARJUN MEHTA", value: "buyer11", subtitle: "EMP011" },
      { label: "POOJA JOSHI", value: "buyer12", subtitle: "EMP012" },
      { label: "KARAN KAPOOR", value: "buyer13", subtitle: "EMP013" },
      { label: "DIVYA MALHOTRA", value: "buyer14", subtitle: "EMP014" },
      { label: "NIKHIL SAXENA", value: "buyer15", subtitle: "EMP015" },
    ],
  },
];
