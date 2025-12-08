import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Select,
  MenuItem,
  TextField,
  Checkbox,
  FormControlLabel,
  Typography,
  Popover,
  IconButton,
  ListItemButton,
  Switch,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

// --- STYLES ---
import {
  inputBaseStyle,
  dropdownStyle,
  radioSelectMenuStyle,
  dateButtonStyle,
  modalLeftRailStyle,
  modalRightRailStyle,
  modalContentStyle,
} from "../Dashboard/Dashboard.styles";

// --- ICONS ---
import { FilterIcon, DropdownIcon, SearchIconCustom } from "../ui/icons";

// UPDATED IMPORT: Pointing to local ./types
import { FilterConfigItem, FilterState, FilterOption } from "../../types";
import { CalendarIcon } from "../ui/icons";

interface FilterProps {
  filterConfig: FilterConfigItem[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  maxInline?: number;
  showOverflowButton?: boolean;
  showNum?: boolean;
  maxSelection?: number;
  topN?: number;
}

// UPDATED IMPORT: DateFilterPopover
import DateFilterPopover from "./DateFilterPopover";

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
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showTopN, setShowTopN] = useState(false);
  const [dateAnchorEl, setDateAnchorEl] = useState<HTMLElement | null>(null);
  const [activeDateKey, setActiveDateKey] = useState<string | null>(null);

  // Helper to get the label for a RadioSelect
  function getRadioSelectLabel(
    options: FilterOption[] | undefined,
    value: string | string[] | React.ReactNode
  ): string {
    if (!options) return String(value);

    // Convert value to string if it's a ReactNode
    const stringValue = typeof value === "string" ? value : String(value);

    for (const opt of options) {
      if (opt.value === stringValue) {
        return typeof opt.label === "string" ? opt.label : String(opt.label);
      }
      if (opt.subOptions) {
        for (const sub of opt.subOptions) {
          if (sub.value === stringValue) {
            return typeof sub.label === "string"
              ? sub.label
              : String(sub.label);
          }
        }
      }
    }
    return stringValue;
  }

  // Separate inline vs. hidden filters
  const inlineFilters = filterConfig.slice(0, maxInline);
  const hiddenFilters = filterConfig.slice(maxInline);

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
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
    if (anchorEl && hiddenFilters.length > 0) {
      setActiveCategory(hiddenFilters[0].key);
    } else {
      setActiveCategory(null);
    }
  }, [anchorEl, hiddenFilters]);

  const renderFilter = (item: FilterConfigItem) => {
    const { type, key, label, options, disabled } = item;
    const value = filters[key];

    if (type === "Select") {
      return (
        <Select
          size="small"
          value={value || ""}
          onChange={(e) => handleFilterChange(key, e.target.value)}
          displayEmpty
          disabled={disabled}
          sx={dropdownStyle}
          IconComponent={DropdownIcon}
        >
          {options?.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {opt.label}
            </MenuItem>
          ))}
        </Select>
      );
    }

    if (type === "RadioSelect") {
      return (
        <Select
          size="small"
          value={value || ""}
          disabled={disabled}
          sx={dropdownStyle}
          IconComponent={DropdownIcon}
          renderValue={(selected) => {
            if (!selected) return label;
            return getRadioSelectLabel(options, selected);
          }}
          MenuProps={{
            slotProps: {
              paper: {
                // sx: radioSelectMenuStyle,
                sx: {
                  ...radioSelectMenuStyle,
                  marginBottom: "8px",
                },
              },
            },
          }}
          // renderValue={(selected) => {
          //   if (!selected) return label;
          //   const opt = options?.find(
          //     (o) =>
          //       o.value === selected ||
          //       o.subOptions?.some((sub) => sub.value === selected)
          //   );
          //   if (!opt) return selected;
          //   const sub = opt.subOptions?.find((s) => s.value === selected);
          //   return sub ? sub.label : opt.label;
          // }}
        >
          {options?.map((opt) => {
            if (opt.subOptions) {
              return (
                <Box key={opt.value}>
                  <ListItemButton
                    onClick={() => {
                      // When parent is clicked, select the first child
                      const firstChild = opt.subOptions?.[0];
                      if (firstChild) {
                        handleFilterChange(key, firstChild.value);
                      }
                    }}
                    sx={{
                      fontWeight: 600,
                      color: "#1C1F22",
                      "&:hover": { bgcolor: "#F3F4F6" },
                    }}
                  >
                    {opt.label}
                  </ListItemButton>
                  {opt.subOptions.map((sub) => (
                    <MenuItem
                      key={sub.value}
                      value={sub.value}
                      sx={{
                        pl: 4,
                        fontSize: "0.875rem",
                        color: "#52525B",
                        "&:hover": { bgcolor: "#F3F4F6" },
                      }}
                    >
                      {sub.label}
                    </MenuItem>
                  ))}
                </Box>
              );
            }
            return (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            );
          })}
        </Select>
      );
    }

    if (type === "Date") {
      return (
        <Button
          key={key}
          variant="outlined"
          endIcon={<CalendarIcon fontSize="small" />}
          sx={{
            ...dateButtonStyle,
            ...(disabled && { pointerEvents: "none", cursor: "default" }),
          }}
          onClick={(e) => {
            setDateAnchorEl(e.currentTarget);
            setActiveDateKey(key);
          }}
          disabled={disabled}
        >
          {value || label}
        </Button>
      );
    }

    if (type === "SearchableSelect") {
      return (
        <TextField
          size="small"
          placeholder={typeof label === "string" ? label : String(label)}
          disabled={disabled}
          value={value || ""}
          onChange={(e) => handleFilterChange(key, e.target.value)}
          sx={inputBaseStyle}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIconCustom />
              </InputAdornment>
            ),
          }}
        />
      );
    }

    if (type === "IconSelect") {
      return (
        <Box display="flex" gap={1}>
          {options?.map((opt) => (
            <IconButton
              key={opt.value}
              onClick={() => handleFilterChange(key, opt.value)}
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                border:
                  value === opt.value
                    ? "2px solid #01458E"
                    : "1px solid #E5E7EB",
                bgcolor: value === opt.value ? "#EEF5FF" : "white",
                "&:hover": {
                  bgcolor: value === opt.value ? "#EEF5FF" : "#F3F4F6",
                },
              }}
            >
              {opt.icon}
            </IconButton>
          ))}
        </Box>
      );
    }

    return null;
  };

  const renderPopUpContent = () => {
    if (!activeCategory) return null;
    const item = hiddenFilters.find((f) => f.key === activeCategory);
    if (!item || item.type !== "MultiSelect") return null;

    const currentSelection = (filters[activeCategory] as string[]) || [];
    const allOptions = item.options || [];

    // Filter options based on search
    const filteredOptions = allOptions.filter((opt) => {
      const labelStr =
        typeof opt.label === "string" ? opt.label : String(opt.label);
      return labelStr.toLowerCase().includes(searchQuery.toLowerCase());
    });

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
            placeholder="Search..."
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
                mb: 2,
                p: 2,
                bgcolor: "#FEF3C7",
                borderRadius: 2,
                border: "1px solid #FCD34D",
              }}
            >
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography variant="body2" color="#92400E" fontWeight={500}>
                  ⚠️ Max {maxSelection} selections allowed
                </Typography>
                <Typography variant="caption" color="#92400E">
                  {currentSelection.length}/{maxSelection} selected
                </Typography>
              </Box>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="body2" color="#92400E">
                  Show Top {topN} only
                </Typography>
                <Switch
                  checked={showTopN}
                  onChange={(e) => setShowTopN(e.target.checked)}
                  size="small"
                />
              </Box>
            </Box>
          )}

          {displayOptions.map((opt) => (
            <Box key={opt.value} sx={{ mb: 1 }}>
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
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2">{opt.label}</Typography>
                    {opt.subtitle && (
                      <Typography variant="caption" color="text.secondary">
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
        <Box key={item.key}>{renderFilter(item)}</Box>
      ))}

      {/* OVERFLOW BUTTON (FILTERS) */}
      {showOverflowButton && hiddenFilters.length > 0 && (
        <>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            endIcon={
              showNum ? (
                <Box
                  sx={{
                    bgcolor: "#01458E",
                    color: "white",
                    borderRadius: "50%",
                    width: 20,
                    height: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                  }}
                >
                  {hiddenFilters.length}
                </Box>
              ) : null
            }
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              textTransform: "none",
              color: "#01458E",
              borderColor: "#E5E7EB",
              bgcolor: "white",
              height: 40,
              px: 2,
              "&:hover": {
                bgcolor: "#F3F4F6",
                borderColor: "#B0B8C4",
              },
            }}
          >
            Filters
          </Button>

          <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={() => setAnchorEl(null)}
            anchorOrigin={{
              vertical: "bottom",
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
                  // width: 700,
                  // maxHeight: 600,
                  // mt: 1,
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
                },
              },
            }}
          >
            <Box display="flex" width={700} height={450}>
              {/* LEFT RAIL: Category List */}
              <Box sx={modalLeftRailStyle}>
                {hiddenFilters.map((item) => (
                  <Box
                    key={item.key}
                    onClick={() => setActiveCategory(item.key)}
                    sx={{
                      p: 2,
                      cursor: "pointer",
                      bgcolor:
                        activeCategory === item.key ? "#EEF5FF" : "transparent",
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
                {/* Header */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    py: 1.5,
                    px: 2,
                    borderBottom: "1px solid #E5E7EB",
                  }}
                >
                  <Typography variant="h6" fontWeight={500}>
                    {hiddenFilters.find((f) => f.key === activeCategory)?.label}
                  </Typography>
                  <IconButton size="small" onClick={() => setAnchorEl(null)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>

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
