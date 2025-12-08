import { SxProps, Theme } from "@mui/material/styles";

// --- Tab Styles ---
export const tabContainerStyle: SxProps<Theme> = {
  bgcolor: "background.paper",
  p: 0.5,
  borderRadius: 2.5,
  minHeight: "unset",
  // paddingTop: 20px,
};

export const tabStyle: SxProps<Theme> = {
  textTransform: "none",
  fontWeight: 400,
  fontSize: "0.875rem",
  color: "text.disabled",
  minHeight: "35px",
  minWidth: "125px",
  gap: 1,
  borderRadius: 2,
  padding: "6px 16px",
  zIndex: 1,
  transition: "all 0.2s ease",
  "&.Mui-selected": {
    color: "text.primary",
    bgcolor: "white",
    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.08)",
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
  // minWidth: 140,
  height: "40px",
  fontWeight: 400,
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

export const radioSelectMenuStyle: SxProps<Theme> = {
  // marginTop: "4px", // Slight offset to ensure border visibility or 0 to flush
  borderRadius: 2,
  bgcolor: "white",
  // position: 'absolute', top: '25px', left: '60px',
  // boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
  // minWidth: "200px",
  padding: 1,
  "& .MuiList-root": {
    padding: 0,
  },
  // left: "-10px !important",
};

export const radioSelectHeaderStyle: SxProps<Theme> = {
  color: "#01458E",
  fontWeight: 500,
  fontSize: "1rem",
  lineHeight: "1.5",
  padding: "8px 16px",
  marginBottom: "4px",
};

export const radioSelectMenuItemStyle: SxProps<Theme> = {
  borderRadius: 2,
  padding: "6px 12px",
  minHeight: "auto",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.04)",
  },
  "&.Mui-selected": {
    backgroundColor: "transparent",
    "&:hover": {
      backgroundColor: "rgba(0, 0, 0, 0.04)",
    },
  },
  "& .MuiTypography-root": {
    fontSize: "0.875rem",
    color: "#374151", // Gray-700
  },
};

export const nestedPillContainerStyle: SxProps<Theme> = {
  display: "flex",
  gap: 1,
  mt: 1,
  ml: 0, // Align with text
  flexWrap: "wrap",
};

export const pillButtonStyle = (selected: boolean): SxProps<Theme> => ({
  textTransform: "none",
  borderRadius: "6px",
  fontSize: "0.75rem",
  fontWeight: 400,
  padding: "2px 8px",
  minWidth: "auto",
  height: "24px",
  border: "1px solid",
  borderColor: selected ? "#01458E" : "#E5E7EB",
  color: selected ? "#01458E" : "text.secondary",
  bgcolor: selected ? "rgba(1, 69, 142, 0.04)" : "transparent",
  "&:hover": {
    borderColor: selected ? "#01458E" : "#B0B8C4",
    bgcolor: selected ? "rgba(1, 69, 142, 0.08)" : "#F9FAFB",
  },
});

export const dateButtonStyle: SxProps<Theme> = {
  ...inputBaseStyle,
  textTransform: "none",
  color: "#01458E",
  fontWeight: 400,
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
  flexDirection: "column",
  flex: 1,
  overflow: "hidden",
  // width: "50%",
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
  bgcolor: "white",
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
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
  // height: "100%",
  display: "flex",
  flexDirection: "column",
  borderRadius: 3,
  // overflow: "hidden",
  border: "1px solid #E5E7EB",
  bgcolor: "#EEF5FF",
  // p: 2,
  mt: "80px",
  // minHeight: "1000px"
};

export const cardHeaderStyle: SxProps<Theme> = {
  p: 2,
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  // maxHeight: "70px",
  pb: 1,
};

export const iconWrapperStyle: SxProps<Theme> = {
  width: 56,
  height: 56,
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
  borderRadius: 3,
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  minHeight: "168px",
};

// --- Stats Grid Styles ---

export const statsContainerStyle: SxProps<Theme> = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  gap: 3,
  rowGap: 1,
  mt: 3,
  px: 3,
  overflowX: "auto",
  pb: 1,
  flexWrap: "wrap",
};

export const statsCardWrapperStyle: SxProps<Theme> = {
  flex: 1,
  // maxHeight: "256px", // Removed to prevent cropping with fixed navbar
  minWidth: "428px",
  width: "100%",
};

// --- SUMMARY CONTAINER STYLE ---
export const summaryContainerStyle: SxProps<Theme> = {
  bgcolor: "white",
  borderRadius: 3,
  border: "1px solid #E5E7EB",
  overflow: "hidden",
  mt: 3,
  mx: 3,
  p: 2,
};

// --- BOvP Graph Container Style ---
export const bovpGraphContainerStyle: SxProps<Theme> = {
  bgcolor: "white",
  borderRadius: 3,
  border: "1px solid #E5E7EB",
  overflow: "hidden",
  mt: 3,
  mx: 3,
  p: 2,
  // width: "100%",
};
