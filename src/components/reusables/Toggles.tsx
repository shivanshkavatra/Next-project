import { CITY_COLORS } from "@/src/constants/cityColors";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import React from "react";

// Updated props to accept dynamic city name and value
interface CustomToggleSegmentProps {
  city: string;
  value?: string | number;
}

export default function CustomToggleSegment({ city, value = "90 Lac" }: CustomToggleSegmentProps) {
  const [selected, setSelected] = React.useState("1");

  const handleChange = (event: React.MouseEvent<HTMLElement>, newValue: string) => {
    if (newValue !== null) {
      setSelected(newValue);
    }
  };

  const color = CITY_COLORS[city];

  return (
    <ToggleButtonGroup
      color="primary"
      value={selected}
      exclusive
      onChange={handleChange}
      aria-label={`${city} Segment`}
      sx={{
        borderRadius: '25px',
        height: '32px', // Enforce a consistent height
        border: `1px solid ${color}`,
        backgroundColor: 'white',
        
        '& .MuiToggleButton-root': {
          border: 'none',
          padding: '0px 12px',
          fontWeight: 500,
          fontSize: '12px',
          textTransform: 'none',
          color: color,
          lineHeight: 1.2,
          
          '&.Mui-selected': {
            backgroundColor: `rgba(${color}, 0.1)`,
            color: color,
            
            '&:first-of-type': {
              borderTopLeftRadius: '25px',
              borderBottomLeftRadius: '25px',
            },
            '&:last-of-type': {
              borderTopRightRadius: '25px',
              borderBottomRightRadius: '25px',
            },
          },

          '&:not(:first-of-type)': {
             borderLeft: `1px solid ${color}`,
          },
        },
      }}
    >
      <ToggleButton sx={{ pointerEvents: 'none' }} value="1">{city}</ToggleButton>
      <ToggleButton sx={{ pointerEvents: 'none' }} value="2">{value}</ToggleButton>
    </ToggleButtonGroup>
  );
}