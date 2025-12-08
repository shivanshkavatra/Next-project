import React from "react";
import { Box, Typography } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import {
  cardContainerStyle,
  cardHeaderStyle,
  iconWrapperStyle,
  tableContainerStyle
} from ".././Dashboard.styles";
import { DashboardCardProps } from "../../../types";
import GenericTable from "../../reusables/GenericTable"; 

export default function DashboardCard<T>({
  title,
  icon,
  mainValue,
  trend,
  data,
  columns,
  footer,
}: DashboardCardProps<T>) {
  return (
    <Box sx={cardContainerStyle}>
      {/* 1. BLUE HEADER SECTION */}
      <Box sx={cardHeaderStyle}>
        <Box sx={{ display: "flex", alignItems: "flex-start", flex: 1 }}>
          {/* Icon */}
          <Box sx={iconWrapperStyle}>{icon}</Box>
          
          {/* Title & Value Stack */}
          <Box>
            <Typography variant="body2" color="#52525B" fontSize={"14px"} fontWeight={500} pt={1} mb={0}>
              {title}
            </Typography>
            <Typography 
              variant="h4" 
              fontWeight={600} 
              color="#131313" 
              sx={{ fontSize: "24px", lineHeight: 1.2 }}
            >
              {mainValue}
            </Typography>
          </Box>
        </Box>
        
        {/* Trend Indicator (Right side) */}
        {trend && (
          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            {trend.isUp ? (
              <ArrowUpwardIcon sx={{ color: "#FB0101", fontSize: 18, mr: 0.5 }} />
            ) : (
              <ArrowDownwardIcon sx={{ color: "#10B981", fontSize: 18, mr: 0.5 }} />
            )}
            <Typography variant="body2" color="#FB0101" fontWeight={700} mr={0.5}>
              {trend.value}
            </Typography>
            <Typography variant="body2" color="#52525B">
              {trend.label}
            </Typography>
          </Box>
        )}
      </Box>

      {/* 2. REUSABLE TABLE SECTION */}
      <Box sx={tableContainerStyle}>
        {/* We use the 'simple' variant for the cards */}
        <GenericTable 
          data={data} 
          columns={columns} 
          footer={footer} 
          variant="simple" 
        />
      </Box>
    </Box>
  );
}


//   page -> views -> dashboard -> components -> dashboardCard