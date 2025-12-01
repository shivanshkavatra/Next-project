import { SxProps, Theme } from "@mui/material/styles";

export const tabContainerStyle: SxProps<Theme> = {
  bgcolor: "background.paper", // We will set this global color in Part 2
  p: 0.5,
  borderRadius: 2.5,
  minHeight: "unset",
};

export const tabStyle: SxProps<Theme> = {
  textTransform: "none",
  fontWeight: 400,
  fontSize: "0.875rem",
  color: "text.disabled",
  minHeight: "30px",
  borderRadius: 2.5,
  padding: "5px 10px",
  zIndex: 1,
  // Ensure smooth transition for color changes
  transition: "all 0.2s ease", 
  
  "&.Mui-selected": {
    color: "text.primary",
    bgcolor: "white",
    // 1. REMOVE explicit fontWeight change
    // fontWeight: 600, 
    
    // 2. ADD this text-shadow trick to simulate bolding
    // This adds a slight stroke around the text, making it look bold without widening it
    textShadow: "0 0 0.25px currentColor, 0 0 0.25px currentColor",
    // fontWeight: 400, // Keep physical weight the same
  },
};
export const dropdownStyle: SxProps<Theme> = {
  bgcolor: "#FCFDFD",
  borderRadius: 2,
  minWidth: 120,
  height: "40px",
  color: "text.secondary", // Text color
  fontWeight: 400,
  // Target the border
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "#E5E7EB", // Lighter gray border
  },
  // Target the icon
  "& .MuiSvgIcon-root": {
    color: "primary.main", // Icon color
  },
  // Apply brand color on focus/hover
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "primary.main",
  },
};

export const dateButtonStyle: SxProps<Theme> = {
  bgcolor: "#FCFDFD",
  textTransform: "none",
  color: "text.secondary", // Text color
  borderColor: "#E5E7EB",
  borderRadius: 2,
  fontWeight: 400,
  height: "40px",
  px: 2,
  "&:hover": {
    borderColor: "primary.main",
    bgcolor: "rgba(1, 51, 101, 0.04)", // Light hover effect of Brand Color
  },
};
