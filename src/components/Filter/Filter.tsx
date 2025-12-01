// const filterConfig = [{
//     type: "Select",
//     label: "Region",
//     options: ["Domestic", "International"]
//     key: "region"
// }]

// export default function Filter({setFilter, filter, filterConfig}){
//     function onChange(key : string , value : string)
// {
//     setFilter((prev) =>
//     {
//         return({...prev , [key]: value})
//     })

// }
//     return(
//         <>

//         </>
//     )
// }

// // searchable dropdown, multiselect dropdown, date range picker, search bar
// // if more than 3 filter, then show a filter button clicking which will show a filter modal.

// components/Filter.tsx
import React, { useState } from "react";
import {
  Select,
  MenuItem,
  Button,
  SelectChangeEvent,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  TextField,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import FilterListIcon from "@mui/icons-material/FilterList";

// Reuse your existing styles
import { dropdownStyle, dateButtonStyle } from "../Dashboard/Dashboard.styles";

// Types (defined above)
import { FilterConfigItem } from "../../types"; // or define inline

interface FilterProps {
  filterConfig: FilterConfigItem[];
  filters: Record<string, any>; // The single state object
  setFilters: React.Dispatch<React.SetStateAction<Record<string, any>>>;
}

export default function Filter({
  filterConfig,
  filters,
  setFilters,
}: FilterProps) {
  const [openModal, setOpenModal] = useState(false);

  // 1. The Single Handler for all inputs
  const handleChange = (key: string, value: any) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // 2. The Switch Logic to render specific components based on "type"
  const renderInput = (config: FilterConfigItem) => {
    switch (config.type) {
      case "Select":
        return (
          <Select
            key={config.key}
            value={filters[config.key] || ""}
            onChange={(e: SelectChangeEvent) =>
              handleChange(config.key, e.target.value)
            }
            displayEmpty
            size="small"
            IconComponent={ExpandMoreIcon}
            sx={dropdownStyle}
          >
            {/* Handle if options are strings or objects */}
            {config.options?.map((opt) => {
              const val = typeof opt === "string" ? opt : opt.value;
              const lbl = typeof opt === "string" ? opt : opt.label;
              return (
                <MenuItem key={val} value={val}>
                  {lbl}
                </MenuItem>
              );
            })}
          </Select>
        );

      case "Date":
        return (
          // This is a visual representation.
          // In a real app, you'd wrap a DatePicker here or use a hidden date input.
          <Button
            key={config.key}
            variant="outlined"
            endIcon={<CalendarTodayIcon fontSize="small" />}
            sx={dateButtonStyle}
            onClick={() => {
              /* Open Date Picker Logic */
            }}
          >
            {filters[config.key] || config.label || "Select Date"}
          </Button>
        );

      case "Search":
        return (
          <TextField
            key={config.key}
            placeholder={config.label}
            value={filters[config.key] || ""}
            onChange={(e) => handleChange(config.key, e.target.value)}
            size="small"
            sx={{ bgcolor: "#FCFDFD" }}
          />
        );

      default:
        return null;
    }
  };

  // 3. Logic to hide items if > 3
  const visibleFilters = filterConfig.slice(0, 3);
  const hiddenFilters = filterConfig.slice(3);

  return (
    <>
      <Stack direction="row" spacing={1.5} alignItems="center">
        {/* Render First 3 */}
        {visibleFilters.map((config) => renderInput(config))}

        {/* If more than 3, show Filter Button */}
        {hiddenFilters.length > 0 && (
          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            onClick={() => setOpenModal(true)}
            sx={{ ...dateButtonStyle, px: 2 }}
          >
            More Filters
          </Button>
        )}
      </Stack>

      {/* Modal for Extra Filters */}
      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>All Filters</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            {/* Render ALL filters or just the hidden ones depending on preference. 
                Here rendering hidden ones. */}
            {hiddenFilters.map((config) => (
              <Box key={config.key}>{renderInput(config)}</Box>
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenModal(false)}>Done</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
