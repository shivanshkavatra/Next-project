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
  ListSubheader,
  Radio,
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
  radioSelectMenuStyle,
  radioSelectMenuItemStyle,
  radioSelectHeaderStyle,
  nestedPillContainerStyle,
  pillButtonStyle,
} from "../Dashboard/Dashboard.styles";

// UPDATED IMPORT: Pointing to local ./types
import {
  FilterConfigItem,
  FilterState,
  FilterOption,
  FilterProps,
} from "../../types";

// UPDATED IMPORT: DateFilterPopover
import DateFilterPopover from "./DateFilterPopover";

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

  const [openDropdownKey, setOpenDropdownKey] = useState<string | null>(null);
  const [shouldKeepOpen, setShouldKeepOpen] = useState(false);

  // Date filter popover state
  const [dateAnchorEl, setDateAnchorEl] = useState<HTMLElement | null>(null);
  const [activeDateKey, setActiveDateKey] = useState<string | null>(null);

  const handleFilterChange = (key: string, value: any) => {
    // If setFilters is a dummy function (no-op), this won't do anything visible,
    // but the component will still render correctly.
    setFilters((prev: FilterState) => ({ ...prev, [key]: value }));
  };

  const visibleFilters = filterConfig.slice(0, maxInline);
  const hiddenFilters = filterConfig.slice(maxInline);

  // Helper to find label for complex nested radio select
  const getRadioSelectLabel = (
    value: string,
    options: FilterOption[] = [],
    label: React.ReactNode
  ): string => {
    // Convert label to string if it's not already
    const labelStr = typeof label === "string" ? label : String(label || "");

    if (!value) return labelStr;

    // 1. Check top-level options
    const directMatch = options.find((o) => o.value === value);
    if (directMatch)
      return typeof directMatch.label === "string"
        ? directMatch.label
        : String(directMatch.label);

    // 2. Check nested options (subOptions)
    for (const opt of options) {
      if ((opt as any).subOptions) {
        const subMatch = (opt as any).subOptions.find(
          (sub: FilterOption) => sub.value === value
        );
        if (subMatch) {
          // Return "BO in {child label}" for child options
          const subLabel =
            typeof subMatch.label === "string"
              ? subMatch.label
              : String(subMatch.label);
          return `BO in ${subLabel}`;
        }
      }
    }

    return value;
  };

  // --- Renderers for the TOP BAR (Inline) ---
  const renderInlineInput = (config: FilterConfigItem) => {
    const { key, type, options, label, placeholder, disabled } = config;
    const value = filters[key];

    const handleClose = () => {
      setOpenDropdownKey(null);
    };

    const handleOpen = () => {
      if (!disabled) setOpenDropdownKey(key);
    };

    switch (type) {
      case "Select":
        return (
          <Select
            key={key}
            disabled={disabled}
            value={value || ""}
            open={openDropdownKey === key}
            onOpen={handleOpen}
            onClose={handleClose}
            onChange={(e) => {
              handleFilterChange(key, e.target.value);
              handleClose(); // Explicitly close on change
            }}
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

      case "RadioSelect": // New Case for the Order Type style filter
        return (
          <Select
            key={key}
            disabled={disabled}
            value={value || ""}
            open={openDropdownKey === key}
            onOpen={handleOpen}
            onClose={() => {
              // Prevent closing if we want to keep it open for child selection
              if (shouldKeepOpen) {
                setShouldKeepOpen(false);
                return;
              }
              handleClose();
            }}
            onChange={(e) => {
              const selectedValue = e.target.value;

              // Check if the selected value is a parent with subOptions
              const selectedOption = options?.find(
                (o: FilterOption) => o.value === selectedValue
              );
              const hasSubOptions =
                selectedOption &&
                (selectedOption as any).subOptions &&
                (selectedOption as any).subOptions.length > 0;

              if (hasSubOptions) {
                // If parent has children, select the first child and keep dropdown open
                const firstChildValue = (selectedOption as any).subOptions[0]
                  .value;
                handleFilterChange(key, firstChildValue);

                // Set flag to prevent closing
                setShouldKeepOpen(true);

                // Force reopen after a tiny delay to ensure it stays open
                setTimeout(() => {
                  setOpenDropdownKey(key);
                }, 0);
              } else {
                // Direct selection (child or parent without children)
                handleFilterChange(key, selectedValue);
                handleClose(); // Close on direct selection
              }
            }}
            displayEmpty
            size="small"
            IconComponent={(props) => (
              <ExpandMoreIcon {...props} fontSize="small" />
            )}
            sx={{
              ...dropdownStyle,
              "& .MuiSelect-select": {
                // Ensure the trigger text looks standard
                display: "flex",
                alignItems: "center",
              },
            }}
            // Adjust placement to be "on top of that select"
            MenuProps={{
              anchorOrigin: {
                vertical: -1,
                horizontal: "right",
              },
              transformOrigin: {
                vertical: "top",
                horizontal: "right",
              },
              PaperProps: {
                // sx: radioSelectMenuStyle,
                sx: {
                  ...radioSelectMenuStyle,
                  marginBottom: "8px",
                },
              },
            }}
            // renderValue={(selected) => {
            //   if (!selected) return label;
            //   const opt = options?.find(
            //     (o: FilterOption) => o.value === selected
            //   );
            //   return opt ? opt.label : selected;
            // }}
            renderValue={(selected) =>
              getRadioSelectLabel(selected as string, options, label)
            }
          >
            {/* Header inside the dropdown */}
            <ListSubheader disableSticky sx={radioSelectHeaderStyle}>
              {label}
            </ListSubheader>

            {options?.map((opt: FilterOption) => {
              const subOptions = (opt as any).subOptions as FilterOption[];
              // Determine if this parent is "active".
              // It is active if its own value is selected OR if one of its children is selected.
              const isParentSelected =
                value === opt.value ||
                subOptions?.some((sub) => sub.value === value);

              return (
                <MenuItem
                  key={opt.value}
                  value={opt.value}
                  disableRipple
                  sx={{
                    ...radioSelectMenuItemStyle,
                    flexDirection: "column", // Allow stacking of label and sub-options
                    alignItems: "stretch",
                    whiteSpace: "normal", // Allow wrapping if needed
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <Radio
                      checked={!!isParentSelected}
                      size="small"
                      sx={{ p: 0, mr: 1.5, mt: "2px" }} // Align with text top
                    />
                    <ListItemText primary={opt.label} />
                  </Box>

                  {/* Render Sub Options (Pills) if Parent is Selected */}
                  {subOptions && subOptions.length > 0 && (
                    <Box sx={nestedPillContainerStyle}>
                      {subOptions.map((sub) => (
                        <Button
                          key={sub.value}
                          sx={pillButtonStyle(value === sub.value)}
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent bubbling to parent MenuItem
                            handleFilterChange(key, sub.value);
                            handleClose();
                          }}
                        >
                          {sub.label}
                        </Button>
                      ))}
                    </Box>
                  )}
                </MenuItem>
              );
            })}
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
            onClick={(e) => {
              if (!disabled) {
                setDateAnchorEl(e.currentTarget);
                setActiveDateKey(key);
              }
            }}
            disabled={disabled}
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
            getOptionLabel={(option) =>
              typeof option.label === "string"
                ? option.label
                : String(option.label)
            }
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

      {/* DATE FILTER POPOVER */}
      {activeDateKey && (
        <DateFilterPopover
          anchorEl={dateAnchorEl}
          onClose={() => {
            setDateAnchorEl(null);
            setActiveDateKey(null);
          }}
          onApply={(selectedDate) => {
            if (activeDateKey) {
              handleFilterChange(activeDateKey, selectedDate);
            }
            setDateAnchorEl(null);
            setActiveDateKey(null);
          }}
        />
      )}
    </>
  );
}
