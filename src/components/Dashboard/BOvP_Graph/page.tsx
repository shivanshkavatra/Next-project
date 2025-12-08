"use client";

import React, { useMemo, useState } from "react";
import { Box, Button, Stack, Typography, Switch, styled } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import TimelineIcon from "@mui/icons-material/Timeline";

// --- Local Imports (Adjusted for flat directory structure) ---
import { DATA } from "../../../constants/graphData";
import Filter from "../../Filter/Filter";
import Graph from "../../reusables/Graph";
import Toggle from "../../ui/Toggles";
import { FilterState, FilterConfigItem } from "../../../types";
import { bovpGraphContainerStyle } from "../Dashboard.styles";
import CustomizedSwitches from "../../ui/Switch";
import { GraphIcon, ImportIcon } from "../../ui/icons";
import { GRAPH_FILTERS, GRAPH_ICON_FILTERS } from "./constants";

// --- Constants ---

export default function BOvP_Graph() {
  const [isChecked, setIsChecked] = useState(false);

  // Default State
  const [filters, setFilters] = useState<FilterState>({
    kpi: "Lakh",
    city: ["Gurugram"],
    graphType: "Line",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
  };

  // Helper to ensure we always work with an array for cities
  const selectedCities = Array.isArray(filters.city)
    ? filters.city
    : [filters.city];

  // Determine divider and unit based on kpi value
  const getDividerAndUnit = (kpi: string) => {
    switch (kpi) {
      case "Million":
        return { divider: 10, unit: "M" };
      case "Crore":
        return { divider: 100, unit: "Cr" };
      case "Lakh":
      default:
        return { divider: 1, unit: "Lac" };
    }
  };

  const { divider, unit } = getDividerAndUnit(filters.kpi as string);

  const { graphData, totalSum } = useMemo(() => {
    // 1. Transform the array: divide ALL city values by the divider
    const processedData = DATA.map((item: any) => {
      const newItem: any = { ...item };
      // Iterate through keys to process all cities present in data
      Object.keys(item).forEach((key) => {
        if (key !== "name" && typeof item[key] === "number") {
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
  }, [filters.kpi, selectedCities, divider]);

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
          {/* Graph Type Switcher (Icon Filter) */}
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

      {/* Pass graphType to Graph component */}
      <Graph
        checked={isChecked}
        graphData={graphData}
        isMillions={filters.kpi === "Million"}
        cities={selectedCities}
        graphType={filters.graphType}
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
            Total BO Across locations: {Math.round(totalSum)} {unit}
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
            marginRight={0.5}
            color="#1C1F22"
            fontWeight={500}
            fontSize={"20px"}
          >
            Total BO In:
          </Typography>

          {selectedCities.map((city: string) => {
            const cityTotal = graphData.reduce(
              (acc: number, curr: any) => acc + (curr[city] || 0),
              0
            );
            const displayVal = `${Math.round(cityTotal)} ${unit}`;

            return <Toggle key={city} city={city} value={displayVal} />;
          })}
        </Stack>
      </Stack>
    </Box>
  );
}
