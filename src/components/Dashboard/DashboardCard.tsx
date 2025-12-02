import React from "react";
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import {
  cardContainerStyle,
  cardHeaderStyle,
  iconWrapperStyle,
  tableHeaderCellStyle,
  tableBodyCellStyle,
  tableFooterCellStyle,
  tableContainerStyle
} from "./Dashboard.styles";
import { DashboardCardProps } from "../../types"; // Adjusted import to types file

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

      {/* 2. WHITE CARD BODY */}
      <Box sx={tableContainerStyle}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {columns.map((col, index) => (
                  <TableCell
                    key={col.id}
                    align={col.align || (index === 0 ? "left" : "right")} 
                    sx={tableHeaderCellStyle}
                  >
                    {col.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {columns.map((col, colIndex) => {
                    // Determine content: Use render function if exists, otherwise access key
                    const content = col.render 
                      ? col.render(row) 
                      : (col.key ? row[col.key] : "-");

                    return (
                      <TableCell
                        key={`${rowIndex}-${col.id}`}
                        align={col.align || (colIndex === 0 ? "left" : "right")}
                        sx={tableBodyCellStyle}
                      >
                        {content as React.ReactNode}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
              
              {/* Footer Row */}
              {footer && (
                <TableRow>
                  {footer.map((footerCell, idx) => (
                    <TableCell
                      key={idx}
                      align={columns[idx]?.align || (idx === 0 ? "left" : "right")}
                      sx={tableFooterCellStyle}
                    >
                      {footerCell}
                    </TableCell>
                  ))}
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
}