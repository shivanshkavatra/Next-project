// components/DashboardNav.tsx
"use client";

import React, { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import Filter from "../Filter/Filter"; // Import the new component
import { tabContainerStyle, tabStyle } from "./Dashboard.styles";
import { FilterConfigItem } from "../types";

// 1. Define the Config
const DASHBOARD_FILTER_CONFIG: FilterConfigItem[] = [
  {
    type: "Select",
    key: "region",
    label: "Region",
    options: ["Domestic", "International"],
  },
  {
    type: "Select",
    key: "city",
    label: "City",
    options: ["Gurugram", "Delhi", "Mumbai"],
  },
  {
    type: "Date",
    key: "date",
    label: "Today (01 Apr 2024)", // Default label for button
  },
  // Example of a 4th filter to test the Modal logic
  {
    type: "Select",
    key: "status",
    label: "Status",
    options: ["Active", "Pending", "Closed"],
  },
];

export default function DashboardNav() {
  const [activeTab, setActiveTab] = useState(0);

  // 2. Single State Object for all filters
  const [filters, setFilters] = useState<Record<string, any>>({
    region: "Domestic",
    city: "Gurugram",
    date: "Today (01 Apr 2024)",
    status: "Active",
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        justifyContent: "space-between",
        alignItems: "center",
        py: 2,
        px: 3,
        bgcolor: "white",
      }}
    >
      {/* LEFT: Navigation Tabs */}
      <Box sx={tabContainerStyle}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          TabIndicatorProps={{ sx: { display: "none" } }}
          sx={{ minHeight: "unset" }}
        >
          <Tab label="BO Overview" sx={tabStyle} />
          <Tab label="SR Overview" sx={tabStyle} />
          <Tab label="Vendor Dashboard" sx={tabStyle} />
          <Tab label="Stock Overview" sx={tabStyle} />
        </Tabs>
      </Box>

      {/* RIGHT: The Flexible Filter Component */}
      <Filter
        filterConfig={DASHBOARD_FILTER_CONFIG}
        filters={filters}
        setFilters={setFilters}
      />
    </Box>
  );
}
