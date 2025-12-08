import { OrderStats } from "@/src/types";
import { TableColumn } from "@/src/types";

export const boData: OrderStats[] = [
  { label: "Yesterday's BO:", value: "123Lc", count: 12, qty: 145 },
  { label: "2 days ago:", value: "123Lc", count: 12, qty: 145 },
  { label: "3 days ago:", value: "123Lc", count: 12, qty: 145 },
];

export const supplierData = [
  { name: "UNO Minda:", value: "123Lc", count: 12, qty: 145 },
  { name: "NTF India private limited:", value: "123Lc", count: 12, qty: 145 },
  { name: "Nippon Audiotronix Limited:", value: "123Lc", count: 12, qty: 145 },
];

// 3. Define Columns (How to render the data)
export const boColumns: TableColumn<OrderStats>[] = [
  { id: "label", label: "", key: "label", align: "left" },
  { id: "value", label: "Value", key: "value", align: "right" },
  { id: "count", label: "Count", key: "count", align: "right" },
  { id: "qty", label: "QTY", key: "qty", align: "right" },
];

export const supplierColumns: TableColumn<any>[] = [
  { id: "name", label: "Suppliers", key: "name", align: "left" },
  { id: "value", label: "Value", key: "value", align: "right" },
  { id: "count", label: "Count", key: "count", align: "right" },
  { id: "qty", label: "QTY", key: "qty", align: "right" },
];