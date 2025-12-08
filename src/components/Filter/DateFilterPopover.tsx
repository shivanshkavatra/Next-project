import React, { useState } from "react";
import {
  Popover,
  Box,
  Typography,
  IconButton,
  Button,
  Stack,
  ListItemButton,
  Menu,
  MenuItem,
  Select,
  FormControl,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const DAYS = ["M", "Tu", "W", "Th", "F", "Sa", "Su"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

type DateMode = "Day" | "Last 3 Days" | "Week" | "Month" | "Year" | "Custom";

interface DateFilterPopoverProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onApply: (date: string) => void;
}

export default function DateFilterPopover({
  anchorEl,
  onClose,
  onApply,
}: DateFilterPopoverProps) {
  const [selectedMode, setSelectedMode] = useState<DateMode>("Day");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [monthYearAnchor, setMonthYearAnchor] = useState<HTMLElement | null>(
    null
  );
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = (firstDay.getDay() + 6) % 7; // Monday = 0

    const days: (number | null)[] = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const days = getDaysInMonth(currentMonth);

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  const handleModeChange = (mode: DateMode) => {
    setSelectedMode(mode);
    const today = new Date();

    switch (mode) {
      case "Day":
        setStartDate(today);
        setEndDate(null);
        break;
      case "Last 3 Days":
        const threeDaysAgo = new Date(today);
        threeDaysAgo.setDate(today.getDate() - 2);
        setStartDate(threeDaysAgo);
        setEndDate(today);
        break;
      case "Week":
        const weekStart = new Date(today);
        // weekStart.setDate(today.getDate() - today.getDay() + 1); // Monday
        weekStart.setDate(today.getDate() - 6); // Monday
        // const weekEnd = new Date(weekStart);
        // weekEnd.setDate(weekStart.getDate() + 6);
        setStartDate(weekStart);
        setEndDate(today);
        break;
      case "Month":
        // const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const monthStart = new Date(
          today.getFullYear(),
          today.getMonth() - 1,
          today.getDate() - 1
        );
        // const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        // const monthEnd = new Date("Mon Jan 08 2026 10:31:30 GMT+0530 (India Standard Time)");
        // const monthStart = new Date(monthEnd.getFullYear(), monthEnd.getMonth() - 1, monthEnd.getDate() - 1);
        setStartDate(monthStart);
        setEndDate(today);
        // console.log(today);
        break;
      case "Year":
        const yearStart = new Date(today.getFullYear(), 0, 1);
        const yearEnd = new Date(today.getFullYear(), 11, 31);
        setStartDate(yearStart);
        setEndDate(yearEnd);
        break;
      case "Custom":
        setStartDate(null);
        setEndDate(null);
        break;
    }
  };

  const handleDateClick = (day: number) => {
    if (selectedMode !== "Custom") return;

    const clickedDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );

    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
    } else {
      if (clickedDate < startDate) {
        setEndDate(startDate);
        setStartDate(clickedDate);
      } else {
        setEndDate(clickedDate);
      }
    }
  };

  const isStartDate = (day: number) => {
    if (!startDate) return false;
    return (
      startDate.getDate() === day &&
      startDate.getMonth() === currentMonth.getMonth() &&
      startDate.getFullYear() === currentMonth.getFullYear()
    );
  };

  const isEndDate = (day: number) => {
    if (!endDate) return false;
    return (
      endDate.getDate() === day &&
      endDate.getMonth() === currentMonth.getMonth() &&
      endDate.getFullYear() === currentMonth.getFullYear()
    );
  };

  const isDateInRange = (day: number) => {
    if (!startDate || !endDate) return false;
    const date = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day
    );
    return date > startDate && date < endDate;
  };

  const formatDate = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  const handleApply = () => {
    let dateString = "";
    if (selectedMode === "Custom") {
      if (startDate && endDate) {
        dateString = `${formatDate(startDate)} - ${formatDate(endDate)}`;
      } else if (startDate) {
        dateString = formatDate(startDate);
      }
    } else {
      if (startDate) {
        dateString = `${selectedMode} (${formatDate(startDate)})`;
      }
    }
    onApply(dateString);
  };

  const handleClear = () => {
    setStartDate(null);
    setEndDate(null);
    setSelectedMode("Day");
  };

  return (
    <Popover
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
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
            width: 500,
            //   mt: 1,
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 2,
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Typography variant="h6" fontWeight={500} color="#01458E">
          Date Filter
        </Typography>
        <IconButton size="small" onClick={onClose}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Content */}
      <Box display="flex" height={350}>
        {/* Left Sidebar */}
        <Box
          sx={{
            width: "35%",
            bgcolor: "#F9FAFB",
            borderRight: "1px solid #E5E7EB",
            p: 2,
          }}
        >
          <Stack spacing={0.5}>
            {(
              [
                "Day",
                "Last 3 Days",
                "Week",
                "Month",
                "Year",
                "Custom",
              ] as DateMode[]
            ).map((mode) => (
              <ListItemButton
                key={mode}
                onClick={() => handleModeChange(mode)}
                sx={{
                  borderRadius: 2,
                  bgcolor: selectedMode === mode ? "#EEF5FF" : "transparent",
                  color: selectedMode === mode ? "#01458E" : "#52525B",
                  fontWeight: selectedMode === mode ? 600 : 400,
                  "&:hover": {
                    bgcolor: selectedMode === mode ? "#EEF5FF" : "#F3F4F6",
                  },
                }}
              >
                {mode}
              </ListItemButton>
            ))}
          </Stack>
        </Box>

        {/* Right Calendar */}
        <Box
          sx={{
            width: "65%",
            bgcolor: "white",
            p: 4, // Reduced padding
            pt: 2,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Calendar Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1.5, // Reduced margin
              height: "32px", // Reduced height
            }}
          >
            <IconButton onClick={handlePrevMonth} size="small">
              <ChevronLeftIcon />
            </IconButton>
            <Button
              onClick={(e) => {
                setMonthYearAnchor(e.currentTarget);
                setSelectedMonth(currentMonth.getMonth());
                setSelectedYear(currentMonth.getFullYear());
              }}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{
                color: "#1C1F22",
                fontWeight: 500,
                fontSize: "1rem",
                textTransform: "none",
              }}
            >
              {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </Button>
            <Menu
              anchorEl={monthYearAnchor}
              open={Boolean(monthYearAnchor)}
              onClose={() => setMonthYearAnchor(null)}
              slotProps={{
                paper: {
                  sx: {
                    p: 2,
                    minWidth: 150,
                  },
                },
              }}
            >
              <Stack spacing={2}>
                <FormControl fullWidth size="small">
                  <Typography
                    variant="caption"
                    sx={{ mb: 0.5, color: "#6B7280" }}
                  >
                    Month
                  </Typography>
                  <Select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  >
                    {MONTHS.map((month, index) => (
                      <MenuItem key={index} value={index}>
                        {month}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth size="small">
                  <Typography
                    variant="caption"
                    sx={{ mb: 0.5, color: "#6B7280" }}
                  >
                    Year
                  </Typography>
                  <Select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                  >
                    {Array.from(
                      { length: 10 },
                      (_, i) => new Date().getFullYear() - 5 + i
                    ).map((year) => (
                      <MenuItem key={year} value={year}>
                        {year}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  disableElevation
                  onClick={() => {
                    setCurrentMonth(new Date(selectedYear, selectedMonth));
                    setMonthYearAnchor(null);
                  }}
                  sx={{
                    bgcolor: "#01458E",
                    textTransform: "none",
                    "&:hover": { bgcolor: "#013A75" },
                  }}
                >
                  Apply
                </Button>
              </Stack>
            </Menu>
            <IconButton onClick={handleNextMonth} size="small">
              <ChevronRightIcon />
            </IconButton>
          </Box>

          {/* Day Headers */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: 0,
              mb: 0.5, // Reduced margin
            }}
          >
            {DAYS.map((day) => (
              <Box
                key={day}
                sx={{
                  textAlign: "center",
                  color: "#6B7280",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  py: 0.5,
                }}
              >
                {day}
              </Box>
            ))}
          </Box>

          {/* Calendar Days */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              rowGap: 0.5, // Reduced gap
            }}
          >
            {days.map((day, index) => {
              if (day === null) {
                return <Box key={`empty-${index}`} />;
              }

              const inRange = isDateInRange(day);
              const isStart = isStartDate(day);
              const isEnd = isEndDate(day);

              return (
                <Box
                  key={day}
                  onClick={() => handleDateClick(day)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    aspectRatio: "1",
                    fontSize: "0.875rem", // Smaller font
                    cursor: selectedMode === "Custom" ? "pointer" : "default",
                    // Rounded corners only on outer edges
                    borderRadius:
                      isStart && isEnd
                        ? "4px" // Single day selection
                        : isStart
                        ? "4px 0 0 4px" // Left rounded
                        : isEnd
                        ? "0 4px 4px 0" // Right rounded
                        : "0px", // No rounding for middle
                    bgcolor:
                      isStart || isEnd
                        ? "#01458E"
                        : inRange
                        ? "#E8F2FF"
                        : "transparent",
                    color: isStart || isEnd ? "white" : "#1C1F22",
                    fontWeight: isStart || isEnd ? 600 : 400,
                    // Use box-shadow for outline effect (doesn't take space)
                    boxShadow:
                      isStart && isEnd
                        ? "inset 0 0 0 1px #01458E" // Full outline for single day
                        : isStart
                        ? "inset 1px 1px 0 0 #01458E, inset 0 -1px 0 0 #01458E" // Left, top, bottom
                        : isEnd
                        ? "inset -1px 1px 0 0 #2763b1ff, inset 0 -1px 0 0 #2763b1ff" // Right, top, bottom
                        : inRange
                        ? "inset 0 1px 0 0 #2763b1ff, inset 0 -1px 0 0 #2763b1ff" // Top and bottom only
                        : "none",
                    "&:hover": {
                      bgcolor:
                        selectedMode === "Custom"
                          ? isStart || isEnd
                            ? "#01458E"
                            : "#F3F4F6"
                          : isStart || isEnd
                          ? "#01458E"
                          : inRange
                          ? "#E8F2FF"
                          : "transparent",
                    },
                  }}
                >
                  {day}
                </Box>
              );
            })}
          </Box>

          {/* Custom Date Pills - Always rendered to reserve space */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              //   pt: 2,
              //   pb: 1,
              height: "58px", // Fixed height to prevent layout shift
              //   borderTop: "1px solid #E5E7EB",
              visibility:
                selectedMode === "Custom" && (startDate || endDate)
                  ? "visible"
                  : "hidden",
            }}
          >
            {startDate && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "nowrap",
                  // alignItems: "center",
                  px: 1,
                  py: 0.75,
                  gap: 1,
                  borderRadius: 6,
                  border: "1px solid #E5E7EB",
                  bgcolor: "white",
                }}
              >
                <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                  {formatDate(startDate)}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => setStartDate(null)}
                  sx={{ color: "#EF4444" }}
                >
                  <CloseIcon sx={{ fontSize: "0.7rem" }} />
                </IconButton>
              </Box>
            )}
            {/* {startDate && endDate && (
              <Typography variant="body2" sx={{ color: "#6B7280" }}>
                to
              </Typography>
            )} */}
            {endDate && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  //   gap: 1,
                  px: 1,
                  py: 0.75,
                  borderRadius: 6,
                  border: "1px solid #E5E7EB",
                  bgcolor: "white",
                }}
              >
                <Typography variant="body2" sx={{ fontSize: "0.875rem" }}>
                  {formatDate(endDate)}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => setEndDate(null)}
                  sx={{ color: "#EF4444" }}
                >
                  <CloseIcon sx={{ fontSize: "0.7rem" }} />
                </IconButton>
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Footer */}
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
          onClick={handleClear}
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
          onClick={handleApply}
          sx={{
            textTransform: "none",
            bgcolor: "#01458E",
            "&:hover": { bgcolor: "#013A75" },
          }}
        >
          Apply
        </Button>
      </Box>
    </Popover>
  );
}
