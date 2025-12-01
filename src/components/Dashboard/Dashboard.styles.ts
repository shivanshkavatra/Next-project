import { SxProps, Theme } from "@mui/material/styles";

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
  color: "#01458E", // Updated color
  ".MuiSelect-select": {
    display: "flex",
    alignItems: "center",
    py: 0,
  },
  // Ensure the icon also matches or stays primary if preferred
  "& .MuiSvgIcon-root": {
    color: "#01458E", 
  },
};

export const dateButtonStyle: SxProps<Theme> = {
  ...inputBaseStyle,
  textTransform: "none",
  color: "#01458E", // Updated color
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
    color: "#01458E", // Icon color matches text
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