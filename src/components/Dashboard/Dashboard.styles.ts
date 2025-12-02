import { SxProps, Theme } from "@mui/material/styles";
import { wrap } from "module";

// --- Tab Styles ---
export const tabContainerStyle: SxProps<Theme> = {
  bgcolor: "background.paper",
  p: 0.5,
  borderRadius: 2.5,
  minHeight: "unset",
};

export const tabStyle: SxProps<Theme> = {
  textTransform: "none",
  fontWeight: 400,
  fontSize: "0.875rem",
  color: "text.disabled",
  minHeight: "35px",
  minWidth: "120px",
  borderRadius: 2,
  padding: "6px 16px",
  zIndex: 1,
  transition: "all 0.2s ease",
  "&.Mui-selected": {
    color: "text.primary",
    bgcolor: "white",
    boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.08)",
    fontWeight: 500,
  },
};

// --- Filter & Input Styles ---
export const inputBaseStyle: SxProps<Theme> = {
  bgcolor: "#FCFDFD",
  borderRadius: 2,
  fontSize: "0.875rem",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#E5E7EB",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#B0B8C4",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "primary.main",
  },
};

export const dropdownStyle: SxProps<Theme> = {
  ...inputBaseStyle,
  minWidth: 140,
  height: "40px",
  color: "#01458E",
  ".MuiSelect-select": {
    display: "flex",
    alignItems: "center",
    py: 0,
  },
  "& .MuiSvgIcon-root": {
    color: "#01458E",
  },
};

export const dateButtonStyle: SxProps<Theme> = {
  ...inputBaseStyle,
  textTransform: "none",
  color: "#01458E",
  border: "1px solid #E5E7EB",
  height: "40px",
  px: 2,
  justifyContent: "space-between",
  minWidth: 180,
  "&:hover": {
    borderColor: "#B0B8C4",
    bgcolor: "#FCFDFD",
  },
  "& .MuiSvgIcon-root": {
    color: "#01458E",
  },
};

// --- Modal Styles ---
export const modalContentStyle: SxProps<Theme> = {
  display: "flex",
  height: "400px",
  p: 0,
  overflow: "hidden",
};

export const modalLeftRailStyle: SxProps<Theme> = {
  width: "35%",
  bgcolor: "#F9FAFB",
  borderRight: "1px solid #E5E7EB",
  overflowY: "auto",
  py: 1,
};

export const modalRightRailStyle: SxProps<Theme> = {
  width: "65%",
  p: 3,
  overflowY: "auto",
  bgcolor: "white",
};

export const modalListItemStyle = (selected: boolean): SxProps<Theme> => ({
  mx: 1,
  my: 0.5,
  borderRadius: 1.5,
  width: "auto",
  cursor: "pointer",
  bgcolor: selected ? "white" : "transparent",
  color: selected ? "primary.main" : "text.secondary",
  fontWeight: selected ? 600 : 400,
  boxShadow: selected ? "0px 1px 3px rgba(0,0,0,0.1)" : "none",
  "&:hover": {
    bgcolor: selected ? "white" : "rgba(0,0,0,0.04)",
  },
});

// --- DASHBOARD CARD STYLES ---

export const cardContainerStyle: SxProps<Theme> = {
  height: "100%",
  // minHeight:"fit-content",
  display: "flex",
  flexDirection: "column",
  // alignItems: "center",
  borderRadius: 3,
  overflow: "hidden",
  border: "1px solid #E5E7EB",
  bgcolor: "#EEF5FF",
};

export const cardHeaderStyle: SxProps<Theme> = {
  // bgcolor: "#EEF5FF",
  p: 2,
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  maxHeight: "70px",
  pb: 1,
  // borderRadius: 3,
};

export const iconWrapperStyle: SxProps<Theme> = {
  width: 56, // Increased from 48
  height: 56, // Increased from 48
  borderRadius: "50%",
  bgcolor: "#E8F2FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#0F5BF0",
  mr: 2,
  mb: 0.5,
};

export const tableContainerStyle: SxProps<Theme> = {
  flexGrow: 1,
  bgcolor: "white",
  px: 3,
  // minHeight: "168px",
  borderRadius: 3,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  minHeight: "168px",
  // position: "absolute",
  // bottom: 0,
  // left: "10px",
  // bgcolor: "white",
};

export const tableHeaderCellStyle: SxProps<Theme> = {
  color: "#6B7280",
  fontWeight: 400,
  fontSize: "0.75rem",
  // borderBottom: "1px solid #F3F4F6",
  // py: 0.5,
  px: 3,
  pb: 0,
};

export const tableBodyCellStyle: SxProps<Theme> = {
  color: "#013365",
  fontWeight: 400,
  fontSize: "0.75rem",
  borderBottom: "1px solid #F3F4F6",
  // py: 1.5,
  px: 3,
};

export const tableFooterCellStyle: SxProps<Theme> = {
  color: "#013365",
  fontWeight: 600,
  fontSize: "0.875rem",
  borderBottom: "none",
  py: 2,
  px: 3,
  bgcolor: "white",
};

// --- Stats Grid Styles ---

export const statsContainerStyle: SxProps<Theme> = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  gap: 3,
  mt: 3,
  px: 3,
  overflowX: "auto",
  pb: 1,
  // position: "relative",
  flexWrap: "wrap",
};

export const statsCardWrapperStyle: SxProps<Theme> = {
  flex: 1,
  // gap: 3,
  // minWidth: "300px",
  maxHeight: "256px",
  minWidth: "428px", // Adjusted to be closer to Figma's ~428px
  // maxWidth: "593px",
  width: "100%",
};
