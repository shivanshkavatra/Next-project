"use client";

import { Box, Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { bovpGraphContainerStyle } from "./Dashboard.styles";
import { GraphIcon, ImportIcon } from "../reusables/icons";
import { useMemo, useState } from "react";
import { FilterState, FilterConfigItem } from "@/src/types";
import Filter from "../Filter/Filter";
import CustomizedSwitches from "../reusables/Switch";
import Graph from "../reusables/Graph";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { DATA } from "@/src/constants/graphData";
import {
  BorderAll,
  BorderAllRounded,
  RoundedCorner,
} from "@mui/icons-material";
import Toggle from "../reusables/Toggles";
// import { Filter } from "@mui/icons-material";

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
      { label: "A", value: "A" },
      { label: "B", value: "B" },
      { label: "C", value: "C" },
    ],
  },
];

export default function BOvP_Graph() {
  const [isChecked, setIsChecked] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    currency: "Lakhs",
    city: "Gurugram",
  });
  console.log({ isChecked });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsChecked(event.target.checked);
  };

  const isMillions = filters.currency === "Millions";
  const { graphData } = useMemo(() => {
    const divider = isMillions ? 10 : 1; // Divide by 10 if Millions, else 1

    // 1. Transform the array for the Graph (so the bars/lines drop too)
    const processedData = DATA.map((item) => ({
      ...item,
      boValue: item.boValue / divider,
    }));

    // 2. Calculate the total sum for the text display
    const sum = processedData.reduce((acc, curr) => acc + curr.boValue, 0);

    // Optional: Format decimals if needed (e.g. 9.0 instead of 9)
    // const formattedSum = isMillions ? sum.toFixed(2) : sum;

    return { graphData: processedData };
  }, [filters.currency]);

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
            // showOverflowButton={false}
            showNum={false}
          />
          <Filter
            filterConfig={GRAPH_ICON_FILTERS}
            filters={filters}
            setFilters={setFilters}
            maxInline={1}
            // showOverflowButton={false}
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
              height: 40, // Match default height of Filter inputs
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
        city={filters.city}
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
            Total BO Across locations: 90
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
        <Stack direction={"row"} alignItems={"center"}>
          <Typography
            marginRight={1}
            color="#1C1F22"
            fontWeight={500}
            fontSize={"20px"}
          >
            Total BO In:
          </Typography>
          {/* <Stack
            direction={"row"}
            gap={0.5}
            alignItems={"center"}
            border={"1px solid #3679FD"}
            borderRadius={5}
            sx={{ height: "20px", width: "auto", display: "inline-flex" }}
            p={"5px 7px"}
          >
            <Typography bgcolor="#3679FD" color="#3679FD" fontWeight={500} fontSize={"12px"}>Gurgaon</Typography>
            
            <Typography color="#3679FD" fontWeight={500} fontSize={"12px"}>90 Lac</Typography>
          </Stack> */}
          <Toggle city={filters.city}/>
        </Stack>
      </Stack>
    </Box>
  );
}
