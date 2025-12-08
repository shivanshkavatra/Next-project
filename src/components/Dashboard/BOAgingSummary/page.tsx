
"use client";

import React, { useState } from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import GenericTable from "../../reusables/GenericTable";
import Filter from "../../Filter/Filter"; 
import { summaryContainerStyle } from "../Dashboard.styles";
import { TableColumn, FilterConfigItem, FilterState } from "../../../types";
import { AgingData } from "../../../types";
import { summaryData, summaryColumns, SUMMARY_FILTERS } from "./constants";
// --- MOCK DATA ---


export default function BackOrderAgingSummary() {
  
  // Stateless implementation: explicitly typed variable instead of 'as' cast
  const [filters, setFilters] = useState<FilterState>({
    kpi : "Lakh",
    customFilter: "filter1"
  });

//   const setFilters: React.Dispatch<React.SetStateAction<FilterState>> = () => {};

  // Custom renderers for specific blue text style
  const enrichedColumns = summaryColumns.map(col => {
    if (col.id === 'label' || col.id === 'total') {
      return {
        ...col,
        render: (row: AgingData) => (
          <Typography color="#01458E" fontSize="0.875rem" fontWeight={400}>
            {col.id === 'label' ? row.label : row.total}
          </Typography>
        )
      }
    }
    return col;
  });

  return (
    <Box sx={summaryContainerStyle}>
      {/* 1. HEADER SECTION */}
      <Stack 
        direction="row" 
        justifyContent="space-between" 
        alignItems="center" 
        mb={2}
        flexWrap="wrap"
        gap={2}
      >
        <Typography variant="h6" color="#01458E" fontWeight={500} fontSize="1.125rem">
          Back Order Aging Summary
        </Typography>

        <Stack direction="row" spacing={1.5} alignItems="center">
            {/* REPLACED MANUAL SELECTS WITH CUSTOM FILTER COMPONENT */}
            <Filter 
              filterConfig={SUMMARY_FILTERS}
              filters={filters}
              setFilters={setFilters}
              maxInline={1}
              // showOverflowButton={false}
              showNum
            />

            <Button 
                variant="contained" 
                disableElevation
                sx={{ 
                    bgcolor: "text.secondary", 
                    textTransform: "none",
                    height: 40, // Match default height of Filter inputs
                    borderRadius: 2,
                    px: 3,
                    "&:hover": { bgcolor: "#012a52" }
                }}
            >
                View Detail
            </Button>
        </Stack>
      </Stack>

      {/* 2. SUMMARY TABLE */}
      <GenericTable 
        variant="summary" 
        data={summaryData} 
        columns={enrichedColumns} 
      />
    </Box>
  );
}