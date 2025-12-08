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
  InputAdornment,
  Switch,
  Popover,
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
import { FilterIcon } from "../ui/icons";

export default function Filter({
  filterConfig,
  filters,
  setFilters,
  maxInline = 3,
  showOverflowButton = true,
  showNum = true,
  maxSelection = 10,
  topN = 10,
}: FilterProps) {
  const [openModal, setOpenModal] = useState(false);
  const [activeModalFilterKey, setActiveModalFilterKey] = useState<string>("");
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showTopN, setShowTopN] = useState(false);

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

  // Separate inline vs. hidden filters
  const inlineFilters = filterConfig.slice(0, maxInline);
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

  const handleMultiSelectChange = (key: string, optionValue: string) => {
    setFilters((prev) => {
      const current = prev[key] as string[];
      const isSelected = current.includes(optionValue);
      let updated: string[];

      if (isSelected) {
        updated = current.filter((v) => v !== optionValue);
      } else {
        if (current.length >= maxSelection) {
          return prev;
        }
        updated = [...current, optionValue];
      }

      return { ...prev, [key]: updated };
    });
  };

  const handleClearAll = () => {
    if (!activeCategory) return;
    const item = hiddenFilters.find((f) => f.key === activeCategory);
    if (!item) return;

    if (item.type === "MultiSelect") {
      setFilters((prev) => ({ ...prev, [activeCategory]: [] }));
    } else {
      const firstOption = item.options?.[0];
      if (firstOption) {
        setFilters((prev) => ({
          ...prev,
          [activeCategory]: firstOption.value,
        }));
      }
    }
  };

  const handleApplyFilters = () => {
    setAnchorEl(null);
    setActiveCategory(null);
    setSearchQuery("");
  };

  useEffect(() => {
    // Only set initial category when popover first opens
    if (anchorEl && hiddenFilters.length > 0 && !activeCategory) {
      setActiveCategory(hiddenFilters[0].key);
    } else if (!anchorEl) {
      setActiveCategory(null);
      setSearchQuery(""); // Reset search when closing
      setShowTopN(false); // Reset top N toggle
    }
  }, [anchorEl, hiddenFilters]);

  const renderPopUpContent = () => {
    if (!activeCategory) return null;
    const item = hiddenFilters.find((f) => f.key === activeCategory);
    if (!item || item.type !== "MultiSelect") return null;

    const currentSelection = (filters[item.key] as string[]) || [];
    const allOptions = item.options || [];

    // Filter options based on search
    const filteredOptions = allOptions.filter((opt) =>
      String(opt.label || "")
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    );

    // Determine which options to display
    const displayOptions = showTopN
      ? filteredOptions.slice(0, topN)
      : filteredOptions;

    // Check if we should show the warning and toggle
    const shouldShowControls = allOptions.length > topN;

    return (
      <Box sx={modalContentStyle}>
        {/* Fixed Search Bar */}
        <Box sx={{ px: 3, pt: 3, pb: 2 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Type to search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          />
        </Box>

        {/* Scrollable Checkbox List */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            px: 3,
          }}
        >
          {/* Selection Limit Warning & Top N Toggle */}
          {shouldShowControls && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  color: "#EF4444",
                  fontSize: "0.75rem",
                  fontWeight: 400,
                }}
              >
                Max selection limit "{maxSelection}"
              </Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#374151",
                    fontSize: "0.875rem",
                    fontWeight: 400,
                  }}
                >
                  Top {topN}
                </Typography>
                <Switch
                  checked={showTopN}
                  onChange={(e) => setShowTopN(e.target.checked)}
                  size="small"
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked": {
                      color: "#01458E",
                    },
                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                      backgroundColor: "#01458E",
                    },
                  }}
                />
              </Box>
            </Box>
          )}

          {displayOptions.map((opt) => (
            <Box key={opt.value} sx={{ mb: 1.5 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={currentSelection.includes(String(opt.value))}
                    onChange={() =>
                      handleMultiSelectChange(activeCategory, String(opt.value))
                    }
                    disabled={
                      !currentSelection.includes(String(opt.value)) &&
                      currentSelection.length >= maxSelection
                    }
                    sx={{
                      color: "#B0B8C4",
                      "&.Mui-checked": {
                        color: "#01458E",
                      },
                    }}
                  />
                }
                label={
                  <Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#1F2937",
                        fontSize: "0.875rem",
                        fontWeight: 400,
                        lineHeight: 1.5,
                      }}
                    >
                      {opt.label}
                    </Typography>
                    {opt.subtitle && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: "#6B7280",
                          fontSize: "0.75rem",
                          lineHeight: 1.4,
                        }}
                      >
                        {opt.subtitle}
                      </Typography>
                    )}
                  </Box>
                }
              />
            </Box>
          ))}
        </Box>
      </Box>
    );
  };

  return (
    <Box display="flex" alignItems="center" gap={1.5}>
      {/* INLINE FILTERS */}
      {inlineFilters.map((item) => (
        <Box key={item.key}>{renderInlineInput(item)}</Box>
      ))}

      {/* OVERFLOW BUTTON (FILTERS) */}
      {showOverflowButton && hiddenFilters.length > 0 && (
        <>
          <Button
            variant="outlined"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              ...dropdownStyle,
              textTransform: "none",
              px: 2,
              borderColor: "#E5E7EB",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#E5E7EB",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#B0B8C4",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "primary.main",
              },
            }}
          >
            Filters ({hiddenFilters.length})
          </Button>

          <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            slotProps={{
              paper: {
                sx: {
                  borderRadius: 3,
                  overflow: "hidden",
                  // width: 500,
                  // maxHeight: 600,
                  // mt: 1,
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
                },
              },
            }}
          >
            <Box display="flex" flexDirection="column" width={500} height={450}>
              {/* FULL WIDTH HEADER */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  py: 2,
                  px: 3,
                  borderBottom: "1px solid #E5E7EB",
                }}
              >
                <Typography variant="h6" fontWeight={600} color="#01458E">
                  Filters
                </Typography>
                <IconButton size="small" onClick={() => setAnchorEl(null)}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* SPLIT LAYOUT: Left Categories + Right Content */}
              <Box display="flex" flex={1} overflow="hidden">
                {/* LEFT RAIL: Category List */}
                <Box sx={modalLeftRailStyle}>
                  {hiddenFilters.map((item) => (
                    <Box
                      key={item.key}
                      onClick={() => {
                        setActiveCategory(item.key);
                        setSearchQuery(""); // Reset search when switching categories
                      }}
                      sx={{
                        p: 2,
                        cursor: "pointer",
                        bgcolor:
                          activeCategory === item.key
                            ? "#EEF5FF"
                            : "transparent",
                        borderLeft:
                          activeCategory === item.key
                            ? "3px solid #01458E"
                            : "3px solid transparent",
                        "&:hover": {
                          bgcolor: "#F3F4F6",
                        },
                      }}
                    >
                      <Typography
                        variant="body2"
                        fontWeight={activeCategory === item.key ? 600 : 400}
                        color={
                          activeCategory === item.key ? "#01458E" : "#52525B"
                        }
                      >
                        {item.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* RIGHT RAIL: Filter Content */}
                <Box sx={modalRightRailStyle}>
                  {/* Content */}
                  {renderPopUpContent()}

                  {/* Footer Actions */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 1.5,
                      p: 2,
                      borderTop: "1px solid #E5E7EB",
                    }}
                  >
                    <Button
                      variant="outlined"
                      onClick={handleClearAll}
                      sx={{
                        textTransform: "none",
                        color: "#52525B",
                        borderColor: "#E5E7EB",
                        "&:hover": {
                          bgcolor: "#F3F4F6",
                          borderColor: "#B0B8C4",
                        },
                      }}
                    >
                      Clear
                    </Button>
                    <Button
                      variant="contained"
                      disableElevation
                      onClick={handleApplyFilters}
                      sx={{
                        textTransform: "none",
                        bgcolor: "#01458E",
                        "&:hover": { bgcolor: "#013A75" },
                      }}
                    >
                      Apply
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Popover>
        </>
      )}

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
    </Box>
  );
}
