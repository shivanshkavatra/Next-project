import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import React from "react";

export default function CustomToggleSegment( {city}: any) {
  const [value, setValue] = React.useState("1");

  const handleChange = (event: React.MouseEvent<HTMLElement>, newValue: string) => {
    if (newValue !== null) {
      setValue(newValue);
    }
  };

  return (
    <ToggleButtonGroup
      color="primary"
      value={value}
      exclusive
      onChange={handleChange}
      aria-label="Custom Segment"
      // 1. Target the entire group container to set the main border radius
      sx={{
        borderRadius: '25px', // Large, consistent border radius for the whole group
        
        // 2. Target the *ToggleButton* children elements (MuiToggleButton-root)
        '& .MuiToggleButton-root': {
          border: 'none', // Remove the individual button borders
          padding: '1.5px 7px',
          fontWeight: 500,
          fontSize: '12px',
          textTransform: 'none', // Prevent capitalization
          color: '#3679FD', // Set the default text color (blue)
          
          // Style for the selected button
          '&.Mui-selected': {
            backgroundColor: 'rgba(25, 118, 210, 0.08)', // Light blue background
            color: '#3679FD', // Ensure text remains blue
            
            // Re-apply border radius for the group edges (left/right)
            // This ensures the whole shape is maintained even when only one is selected
            '&:first-of-type': {
              borderTopLeftRadius: '25px',
              borderBottomLeftRadius: '25px',
            },
            '&:last-of-type': {
              borderTopRightRadius: '25px',
              borderBottomRightRadius: '25px',
            },
          },

          // 3. Style the separator *between* buttons (MuiToggleButton-grouped:not(:first-of-type))
          // By default, Recharts places a border here, we remove it.
          '&:not(:first-of-type)': {
            borderLeft: '1px solid #a8c3f8ff', // If you want a subtle separator line
            // borderLeft: 'none', // Completely remove the separator for the exact look
          },
        },
        
        // 4. Set the final border on the entire group using the MuiToggleButtonGroup-root class
        border: '1px solid #3679FD', // Use the primary color for the overall border
      }}
    >
      <ToggleButton value="1">{city}</ToggleButton>
      <ToggleButton value="2">90 Lac</ToggleButton>
    </ToggleButtonGroup>
  );
}