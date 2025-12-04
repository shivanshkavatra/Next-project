"use client";

import { Box, Button, Stack, Typography } from "@mui/material";
import { bovpGraphContainerStyle } from "./Dashboard.styles";
import { GraphIcon, ImportIcon } from "../reusables/icons"; // Updated import
import { useMemo, useState } from "react";
import { FilterState, FilterConfigItem } from "../../types"; // Updated import
import Filter from "../Filter/Filter"; // Updated import
import CustomizedSwitches from "../reusables/Switch"; // Updated import - Ensure this file exists or mock it if missing
import Graph from "../reusables/Graph"; // Updated import
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { DATA } from "../../constants/graphData"; // Updated import
import Toggle from "../reusables/Toggles"; // Updated import


const GRAPH_FILTERS: FilterConfigItem[] = [
  {
    type: "Select",
    key: "currency",
    label: "Currency",
    options: [
      { label: "BO In Lakhs", value: "Lakhs" },
      { label: "BO In Millions", value: "Millions" },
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

const GRAPH_ICON_FILTERS: FilterConfigItem[] = [
  {
    type: "Select",
    key: "graphIcon",
    label: <GraphIcon />,
    options: [
      { label: "Line", value: "Line" },
      { label: "Bar", value: "Bar" },
      { label: "Pie", value: "Pie" },
    ],
  },
];

export default function BOvP_Graph() {
  const [isChecked, setIsChecked] = useState(false);
  
  // Default to Gurugram selected in an array for MultiSelect
  const [filters, setFilters] = useState<FilterState>({
    currency: "Lakhs",
    city: ["Gurugram"], 
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
  };

  const isMillions = filters.currency === "Millions";
  
  // Helper to ensure we always work with an array for cities
  const selectedCities = Array.isArray(filters.city) ? filters.city : [filters.city];

  const { graphData, totalSum } = useMemo(() => {
    const divider = isMillions ? 10 : 1; 

    // 1. Transform the array: divide ALL city values by the divider
    const processedData = DATA.map((item: any) => {
      const newItem: any = { ...item };
      // Iterate through keys to process all cities present in data
      Object.keys(item).forEach(key => {
        if (key !== 'name' && typeof item[key] === 'number') {
           newItem[key] = item[key] / divider;
        }
      });
      return newItem;
    });

    // 2. Calculate total sum for the selected cities
    let sum = 0;
    processedData.forEach((item: any) => {
      selectedCities.forEach((city: string) => {
        if (item[city]) {
          sum += item[city];
        }
      });
    });

    return { graphData: processedData, totalSum: sum };
  }, [filters.currency, selectedCities, isMillions]); // Added isMillions to deps

  return (
    <Box sx={bovpGraphContainerStyle}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
        flexWrap="wrap"
        gap={2}
      >
        <Typography
          variant="h6"
          color="#01458E"
          fontWeight={500}
          fontSize="1.125rem"
        >
          Back Order vs. Parameters
        </Typography>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <CustomizedSwitches onChange={handleChange} checked={isChecked} />
          <Filter
            filterConfig={GRAPH_FILTERS}
            filters={filters}
            setFilters={setFilters}
            maxInline={1}
            showNum={false}
          />
          <Filter
            filterConfig={GRAPH_ICON_FILTERS}
            filters={filters}
            setFilters={setFilters}
            maxInline={1}
            showNum={false}
          />
          <Button
            variant="contained"
            disableElevation
            sx={{
              bgcolor: "text.secondary",
              textTransform: "none",
              height: 36,
              minWidth: 36,
              borderRadius: 2,
              p: 0,
              "&:hover": { bgcolor: "#012a52" },
            }}
          >
            <ImportIcon />
          </Button>
          <Button
            variant="contained"
            disableElevation
            sx={{
              bgcolor: "text.secondary",
              textTransform: "none",
              height: 40,
              borderRadius: 2,
              px: 3,
              "&:hover": { bgcolor: "#012a52" },
            }}
          >
            View Detail
          </Button>
        </Stack>
      </Stack>
      
      <Graph
        checked={isChecked}
        graphData={graphData}
        isMillions={isMillions}
        cities={selectedCities}
      />
      
      <Stack
        direction={"column"}
        p={2}
        bgcolor={"background.paper"}
        borderRadius={2}
        mt={"10px"}
      >
        <Stack direction={"row"} alignItems={"center"}>
          <Typography
            color="#1C1F22"
            fontWeight={500}
            pb={1}
            fontSize={"20px"}
            lineHeight={"150%"}
          >
            Total BO Across locations: {Math.round(totalSum)} {isMillions ? 'M' : 'Lac'}
            <Button
              variant="contained"
              disableElevation
              sx={{
                bgcolor: "text.secondary",
                textTransform: "none",
                height: 20,
                minWidth: 20,
                borderRadius: 1,
                p: 0,
                ml: 1,
                mb: 0.5,
                "&:hover": { bgcolor: "#012a52" },
              }}
            >
              <ArrowForwardRoundedIcon fontSize="small" />
            </Button>
          </Typography>
        </Stack>
        <Stack direction={"row"} alignItems={"center"} flexWrap="wrap" gap={1}>
          <Typography
            marginRight={1}
            color="#1C1F22"
            fontWeight={500}
            fontSize={"20px"}
          >
            Total BO In:
          </Typography>
          
          {/* Map through selected cities to create multiple toggles */}
          {selectedCities.map((city: string) => {
            // Calculate specific sum for this city to display in toggle
            const cityTotal = graphData.reduce((acc: number, curr: any) => acc + (curr[city] || 0), 0);
            const displayVal = `${Math.round(cityTotal)} ${isMillions ? 'M' : 'Lac'}`;

            return (
              <Toggle 
                key={city} 
                city={city} 
                value={displayVal} 
              />
            );
          })}
        </Stack>
      </Stack>
    </Box>
  );
}