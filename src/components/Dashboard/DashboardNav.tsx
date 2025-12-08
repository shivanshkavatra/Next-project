// components/DashboardNav.tsx
"use client";

import React, { useState } from "react";
import { Box, Tabs, Tab, Paper } from "@mui/material";
import Filter from "../Filter/Filter";
import { tabContainerStyle, tabStyle } from "./Dashboard.styles";
import { FilterConfigItem, FilterState } from "../../types";

// --- CONFIGURATION ---

// 1. TABS CONFIGURATION
const DASHBOARD_TABS = [
  { label: "BO Overview" },
  { label: "SR Overview" },
  { label: "Vendor Dashboard" },
  { label: "Stock Overview" },
];

// Helper function to format today's date
const getTodayFormatted = () => {
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = today.toLocaleString("en-US", { month: "short" });
  const year = today.getFullYear();
  return `Today (${day} ${month} ${year})`;
};

// 2. FILTER CONFIGURATION
const DASHBOARD_FILTERS: FilterConfigItem[] = [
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
    label: getTodayFormatted(),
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

export default function DashboardNav() {
  const [activeTab, setActiveTab] = useState(0);

  const [filters, setFilters] = useState<FilterState>({
    orderType: "Domestic",
    city: "Gurugram",
    date: getTodayFormatted(),
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        justifyContent: "space-between",
        alignItems: "center",
        py: 2,
        px: 5,
        bgcolor: "white",
        borderBottom: "1px solid #E5E7EB",
        position: "fixed",
        zIndex: 1000,
        top: 0,
        left: 0,
        right: 0,
      }}
    >
      {/* LEFT SIDE: Flexible Tabs */}
      <Box sx={tabContainerStyle}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          TabIndicatorProps={{ sx: { display: "none" } }}
          sx={{ minHeight: "unset" }}
          variant="scrollable" // Good practice for dynamic arrays to prevent breaking layout
          scrollButtons="auto"
        >
          {DASHBOARD_TABS.map((tab, index) => (
            <Tab key={index} label={tab.label} sx={tabStyle} disableRipple />
          ))}
        </Tabs>
      </Box>

      {/* RIGHT SIDE: Flexible Filters */}
      <Box sx={{ minWidth: 0 }}>
        <Filter
          filterConfig={DASHBOARD_FILTERS}
          filters={filters}
          setFilters={setFilters}
          maxInline={3}
          showOverflowButton={false}
          showNum={true}
        />
      </Box>
    </Paper>
  );
}
