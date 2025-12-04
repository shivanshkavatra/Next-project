"use client";

import React, { useState, useEffect } from "react";
import {
  Select,
  MenuItem,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogActions,
  Box,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  ListItemButton,
  ListItemText,
  Autocomplete,
  IconButton,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

// UPDATED IMPORT: Pointing to local ./Dashboard.styles
import {
  dropdownStyle,
  dateButtonStyle,
  inputBaseStyle,
  modalContentStyle,
  modalLeftRailStyle,
  modalRightRailStyle,
  modalListItemStyle,
} from "../Dashboard/Dashboard.styles";

// UPDATED IMPORT: Pointing to local ./types
import { FilterConfigItem, FilterState, FilterOption } from "../../types";

interface FilterProps {
  filterConfig: FilterConfigItem[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  maxInline?: number;
  showOverflowButton?: boolean;
  showNum: boolean;
}

export default function Filter({
  filterConfig,
  filters,
  setFilters,
  maxInline = 3,
  showOverflowButton = true,
  showNum = true,
}: FilterProps) {
  const [openModal, setOpenModal] = useState(false);
  const [activeModalFilterKey, setActiveModalFilterKey] = useState<string>("");

  const handleFilterChange = (key: string, value: any) => {
    // If setFilters is a dummy function (no-op), this won't do anything visible,
    // but the component will still render correctly.
    setFilters((prev: FilterState) => ({ ...prev, [key]: value }));
  };

  const visibleFilters = filterConfig.slice(0, maxInline);
  const hiddenFilters = filterConfig.slice(maxInline);

  // --- Renderers for the TOP BAR (Inline) ---
  const renderInlineInput = (config: FilterConfigItem) => {
    const { key, type, options, label, placeholder, disabled } = config;
    const value = filters[key];

    switch (type) {
      case "Select":
        return (
          <Select
            key={key}
            disabled={disabled}
            value={value || ""}
            onChange={(e) => handleFilterChange(key, e.target.value)}
            displayEmpty
            size="small"
            IconComponent={(props) => (
              <ExpandMoreIcon {...props} fontSize="small" />
            )}
            sx={dropdownStyle}
            renderValue={(selected) => {
              if (!selected)
                return <Typography color="text.secondary">{label}</Typography>;
              const opt = options?.find(
                (o: FilterOption) => o.value === selected
              );
              return opt ? opt.label : selected;
            }}
          >
            {options?.map((opt: FilterOption) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </Select>
        );

      case "Date":
        return (
          <Button
            key={key}
            variant="outlined"
            endIcon={<CalendarTodayIcon fontSize="small" />}
            sx={{
              ...dateButtonStyle,
              ...(disabled && { pointerEvents: "none", cursor: "default" }),
            }}
            onClick={() => {
              if (!disabled) {
                /* Open Picker logic */
              }
            }}
          >
            {value || label}
          </Button>
        );

      case "SearchableSelect":
      case "MultiSelect":
        return (
          <Autocomplete
            key={key}
            disabled={disabled}
            multiple={type === "MultiSelect"}
            options={options || []}
            getOptionLabel={(option) => option.label}
            value={
              type === "MultiSelect"
                ? options?.filter((o: FilterOption) =>
                    (value || []).includes(o.value)
                  ) || []
                : options?.find((o: FilterOption) => o.value === value) || null
            }
            onChange={(_, newValue: any) => {
              if (type === "MultiSelect") {
                handleFilterChange(
                  key,
                  newValue.map((v: FilterOption) => v.value)
                );
              } else {
                handleFilterChange(key, newValue ? newValue.value : "");
              }
            }}
            popupIcon={<ExpandMoreIcon fontSize="small" />}
            size="small"
            limitTags={1}
            sx={{ minWidth: 160, ...inputBaseStyle }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={
                  placeholder || (typeof label === "string" ? label : undefined)
                }
                variant="outlined"
              />
            )}
          />
        );

      case "Search":
        return (
          <TextField
            key={key}
            disabled={disabled}
            placeholder={
              placeholder || (typeof label === "string" ? label : undefined)
            }
            value={value || ""}
            onChange={(e) => handleFilterChange(key, e.target.value)}
            size="small"
            InputProps={{
              startAdornment: (
                <SearchIcon
                  fontSize="small"
                  sx={{ mr: 1, color: "text.disabled" }}
                />
              ),
            }}
            sx={{ ...inputBaseStyle, minWidth: 200 }}
          />
        );

      default:
        return null;
    }
  };

  // --- Renderers for the MODAL ---
  const renderModalContent = (config: FilterConfigItem) => {
    const { key, type, options, label, disabled } = config;
    const value = filters[key];

    if (
      type === "Select" ||
      type === "MultiSelect" ||
      type === "SearchableSelect"
    ) {
      return (
        <Stack spacing={1}>
          <Typography
            variant="subtitle2"
            sx={{ mb: 1, color: "text.secondary" }}
          >
            Select {label}
          </Typography>
          {options?.map((opt: FilterOption) => {
            const isSelected =
              type === "MultiSelect"
                ? (value || []).includes(opt.value)
                : value === opt.value;

            return (
              <FormControlLabel
                key={opt.value}
                disabled={disabled}
                control={
                  <Checkbox
                    checked={isSelected}
                    onChange={() => {
                      if (type === "MultiSelect") {
                        const currentArr = value || [];
                        if (isSelected) {
                          handleFilterChange(
                            key,
                            currentArr.filter((v: any) => v !== opt.value)
                          );
                        } else {
                          handleFilterChange(key, [...currentArr, opt.value]);
                        }
                      } else {
                        handleFilterChange(key, isSelected ? "" : opt.value);
                      }
                    }}
                  />
                }
                label={opt.label}
              />
            );
          })}
        </Stack>
      );
    }

    if (type === "Date") {
      return (
        <TextField
          label={label}
          disabled={disabled}
          type="date"
          size="small"
          InputLabelProps={{ shrink: true }}
          value={value || ""}
          onChange={(e) => handleFilterChange(key, e.target.value)}
          fullWidth
        />
      );
    }

    return null;
  };

  useEffect(() => {
    if (openModal && !activeModalFilterKey) {
      const defaultKey =
        hiddenFilters.length > 0 ? hiddenFilters[0].key : filterConfig[0]?.key;

      if (defaultKey) setActiveModalFilterKey(defaultKey);
    }
  }, [openModal, activeModalFilterKey, filterConfig, hiddenFilters]);

  const activeConfig = filterConfig.find((f) => f.key === activeModalFilterKey);

  return (
    <>
      <Stack direction="row" spacing={1.5} alignItems="center">
        {/* 1. Visible Filters */}
        {visibleFilters.map((config) => renderInlineInput(config))}

        {/* 2. "Filter (n)" Button - CONDITIONAL RENDER */}
        {showOverflowButton && hiddenFilters.length > 0 && (
          <Button
            variant="outlined"
            endIcon={<ExpandMoreIcon fontSize="small" />}
            onClick={() => setOpenModal(true)}
            sx={{ ...dateButtonStyle, minWidth: "auto", px: 2 }}
          >
            Filters {showNum ? `(${hiddenFilters.length})` : ""}
          </Button>
        )}
      </Stack>

      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: "hidden" } }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            borderBottom: "1px solid #eee",
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            All Filters
          </Typography>
          <IconButton onClick={() => setOpenModal(false)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Box sx={modalContentStyle}>
          <Box sx={modalLeftRailStyle}>
            {filterConfig.map((config) => {
              const isActive = activeModalFilterKey === config.key;
              const hasValue = Array.isArray(filters[config.key])
                ? filters[config.key].length > 0
                : !!filters[config.key];

              return (
                <ListItemButton
                  key={config.key}
                  selected={isActive}
                  disabled={config.disabled}
                  onClick={() => setActiveModalFilterKey(config.key)}
                  sx={modalListItemStyle(isActive)}
                >
                  <ListItemText
                    primary={config.label}
                    primaryTypographyProps={{
                      variant: "body2",
                      fontWeight: isActive ? 600 : 500,
                    }}
                  />
                  {hasValue && (
                    <Box
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: "primary.main",
                        ml: 1,
                      }}
                    />
                  )}
                </ListItemButton>
              );
            })}
          </Box>

          <Box sx={modalRightRailStyle}>
            {activeConfig ? (
              renderModalContent(activeConfig)
            ) : (
              <Typography color="text.secondary">
                Select a filter to configure
              </Typography>
            )}
          </Box>
        </Box>

        <DialogActions
          sx={{ p: 2, borderTop: "1px solid #eee", bgcolor: "#F9FAFB" }}
        >
          <Button
            onClick={() => setFilters({})}
            color="inherit"
            sx={{ mr: "auto", color: "text.secondary" }}
          >
            Clear All
          </Button>
          <Button
            onClick={() => setOpenModal(false)}
            variant="contained"
            disableElevation
          >
            Apply Filters
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
