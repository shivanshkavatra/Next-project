import React from "react";
import { Box } from "@mui/material";
import DashboardCard from "./DashboardCard";
import {
  statsContainerStyle,
  statsCardWrapperStyle,
} from "../Dashboard.styles";
import { BoxIcon, PeopleIcon } from "../../ui/icons";
import { TableColumn } from "../../../types"; // Import the type definition
import { OrderStats } from "../../../types";
import { boData, supplierData, boColumns, supplierColumns } from "./constants";
// --- MOCK BACKEND DATA & CONFIG ---

// 2. Mock Data (mimicking backend response)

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
