import { FilterConfigItem } from "@/src/types";
import { GraphIcon } from "../../ui/icons";

export const GRAPH_FILTERS: FilterConfigItem[] = [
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
    key: "city",
    label: "City",
    options: [
      { label: "Gurugram", value: "Gurugram" },
      { label: "Delhi", value: "Delhi" },
      { label: "Mumbai", value: "Mumbai" },
    ],
  },
];

export const GRAPH_ICON_FILTERS: FilterConfigItem[] = [
  {
    type: "Select",
    key: "graphType",
    label: <GraphIcon />,
    options: [
      { label: "Line", value: "Line" },
      { label: "Bar", value: "Bar" },
      { label: "Pie", value: "Pie" },
    ],
  },
];
