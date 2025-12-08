import React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  SxProps, 
  Theme 
} from "@mui/material";
import { GenericTableProps, TableVariant } from "../types";

// --- INTERNAL STYLES ---

// 1. SIMPLE STYLE (For Cards like "Today's Actual BO")
const simpleHeaderStyle: SxProps<Theme> = {
  color: "#6B7280",
  fontWeight: 400,
  fontSize: "0.75rem",
  px: 3,
  pb: 0, 
  pt: 2,
  // ADDED: Light border to match the image exactly
  borderBottom: "1px solid #F3F4F6", 
};

const simpleBodyStyle: SxProps<Theme> = {
  color: "#013365",
  fontWeight: 400,
  fontSize: "0.75rem",
  borderBottom: "1px solid #F3F4F6",
  px: 3,
  py: 0.5,
};

const simpleFooterStyle: SxProps<Theme> = {
  color: "#013365",
  fontWeight: 600,
  fontSize: "0.875rem",
  borderBottom: "none",
  py: 2,
  px: 3,
  bgcolor: "white",
};

// 2. SUMMARY STYLE (For "Back Order Aging Summary")
const summaryHeaderStyle: SxProps<Theme> = {
  bgcolor: "#F9FAFB", // Light gray background for header
  color: "#6B7280",
  fontWeight: 400,
  fontSize: "0.875rem",
  borderBottom: "1px solid #E5E7EB",
  whiteSpace: "nowrap",
  py: 1.5,
  px: 2,
  // Rounded corners for the first and last header cells
  "&:first-of-type": {
    borderTopLeftRadius: "8px",
    // borderBottomLeftRadius: "8px",
  },
  "&:last-of-type": {
    borderTopRightRadius: "8px",
    // borderBottomRightRadius: "8px",
  }
};

const summaryBodyStyle: SxProps<Theme> = {
  color: "#111827",
  fontSize: "0.875rem",
  py: 2,
  px: 2,
  borderBottom: "1px solid #F3F4F6",
};

const summaryFooterStyle: SxProps<Theme> = {
  color: "#0F5BF0",
  fontWeight: 600,
  fontSize: "0.875rem",
  py: 2,
  px: 2,
  borderBottom: "none",
};

export default function GenericTable<T>({
  data,
  columns,
  footer,
  variant = "simple"
}: GenericTableProps<T>) {

  const getStyles = (type: TableVariant) => {
    switch (type) {
      case "summary":
        return {
          head: summaryHeaderStyle,
          body: summaryBodyStyle,
          footer: summaryFooterStyle,
          container: { bgcolor: "transparent" }
        };
      case "simple":
      default:
        return {
          head: simpleHeaderStyle,
          body: simpleBodyStyle,
          footer: simpleFooterStyle,
          container: { bgcolor: "white" }
        };
    }
  };

  const styles = getStyles(variant);

  return (
    <TableContainer sx={variant === 'summary' ? { ...styles.container, overflowX: 'auto', border: '1px solid #F3F4F6', borderRadius: 2 } : { ...styles.container, overflowX: 'auto' }}>
      <Table size={variant === 'summary' ? 'medium' : 'small'}>
        <TableHead>
          <TableRow>
            {columns.map((col, index) => (
              <TableCell
                key={col.id}
                align={col.align || (index === 0 ? "left" : "right")}
                sx={styles.head}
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
                const content = col.render
                  ? col.render(row)
                  : col.key
                  ? row[col.key]
                  : "-";

                return (
                  <TableCell
                    key={`${rowIndex}-${col.id}`}
                    align={col.align || (colIndex === 0 ? "left" : "right")}
                    sx={styles.body}
                  >
                    {content as React.ReactNode}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}

          {footer && (
            <TableRow>
              {footer.map((footerCell, idx) => (
                <TableCell
                  key={idx}
                  align={columns[idx]?.align || (idx === 0 ? "left" : "right")}
                  sx={styles.footer}
                >
                  {footerCell}
                </TableCell>
              ))}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}