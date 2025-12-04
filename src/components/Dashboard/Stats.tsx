import React from "react";
import { Box } from "@mui/material";
import DashboardCard from "./DashboardCard";
import { statsContainerStyle, statsCardWrapperStyle } from "./Dashboard.styles";
import { BoxIcon, PeopleIcon } from "../reusables/icons";
import { TableColumn } from "../../types"; // Import the type definition

// --- MOCK BACKEND DATA & CONFIG ---

// 1. Define the shape of your data
interface OrderStats {
  label: string;
  value: string;
  count: number;
  qty: number;
}

// 2. Mock Data (mimicking backend response)
const boData: OrderStats[] = [
  { label: "Yesterday's BO:", value: "123Lc", count: 12, qty: 145 },
  { label: "2 days ago:", value: "123Lc", count: 12, qty: 145 },
  { label: "3 days ago:", value: "123Lc", count: 12, qty: 145 },
];

const supplierData = [
  { name: "UNO Minda:", value: "123Lc", count: 12, qty: 145 },
  { name: "NTF India private limited:", value: "123Lc", count: 12, qty: 145 },
  { name: "Nippon Audiotronix Limited:", value: "123Lc", count: 12, qty: 145 },
];

// 3. Define Columns (How to render the data)
const boColumns: TableColumn<OrderStats>[] = [
  { id: "label", label: "", key: "label", align: "left" },
  { id: "value", label: "Value", key: "value", align: "right" },
  { id: "count", label: "Count", key: "count", align: "right" },
  { id: "qty", label: "QTY", key: "qty", align: "right" },
];

const supplierColumns: TableColumn<any>[] = [
  { id: "name", label: "Suppliers", key: "name", align: "left" },
  { id: "value", label: "Value", key: "value", align: "right" },
  { id: "count", label: "Count", key: "count", align: "right" },
  { id: "qty", label: "QTY", key: "qty", align: "right" },
];

export default function DashboardStats() {
  return (
    <Box sx={statsContainerStyle}>
      {/* CARD 1: Today's Actual BO */}
      <Box sx={statsCardWrapperStyle}>
        <DashboardCard
          title="Today's Actual BO"
          icon={<BoxIcon />}
          mainValue="50"
          trend={{ value: 12, isUp: true, label: "vs yesterday" }}
          // Pass raw data
          data={boData}
          // Pass config
          columns={boColumns}
          footer={["Actual BO until today:", 310, 310, 310]}
        />
      </Box>

      {/* CARD 2: Today's Raw BO */}
      <Box sx={statsCardWrapperStyle}>
        <DashboardCard
          title="Today's Raw BO"
          icon={<BoxIcon />}
          mainValue="50"
          trend={{ value: 12, isUp: true, label: "vs yesterday" }}
          data={boData}
          columns={boColumns}
          footer={["Actual BO until today:", 310, 310, 310]}
        />
      </Box>

      {/* CARD 3: Suppliers Affecting BO */}
      <Box sx={statsCardWrapperStyle}>
        <DashboardCard
          title="Suppliers Affecting BO"
          icon={<PeopleIcon />}
          mainValue="Top 3"
          // Different data source, different column config
          data={supplierData}
          columns={supplierColumns}
          footer={["BO contribution", 310, 310, 310]}
        />
      </Box>
    </Box>
  );
}
