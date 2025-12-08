import React, { useMemo } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Stack, Typography, Box } from "@mui/material";
// Using standard MUI icon as fallback for missing custom icon
import ShowChartIcon from "@mui/icons-material/ShowChart";
import { GraphIcon, GraphLegendIcon, GraphYAxisIcon } from "../ui/icons";

// --- Constants (Inlined to prevent import errors) ---
const CITY_COLORS: Record<string, string> = {
  Gurugram: "#0088FE",
  Delhi: "#00C49F",
  Mumbai: "#FFBB28",
};

const DAY_COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#8dd1e1",
];

// --- Types ---
interface GraphProps {
  checked: boolean;
  graphData: any[];
  isMillions: boolean;
  cities: string[];
  graphType?: string;
}

// --- Shared Helper for Y-Axis Label ---
const renderCustomYAxisLabel = ({ viewBox, isMillions }: any) => {
  const { x, y, width, height } = viewBox;
  return (
    <foreignObject
      x={x - 100}
      y={y + height / 2 - 100}
      width={200}
      height={220}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          transform: "rotate(-90deg)",
          transformOrigin: "center center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <Stack
          direction={"row"}
          alignItems={"center"}
          gap={2}
          width={"240px"}
          justifyContent={"center"}
        >
          {/* Replaced custom GraphYAxisIcon with standard icon */}
          <GraphYAxisIcon />
          {/* <ShowChartIcon sx={{ color: "#949DA7", transform: "rotate(90deg)" }} /> */}
          <Typography
            sx={{
              color: "#949DA7",
              fontWeight: 400,
              fontSize: "16px",
              whiteSpace: "nowrap",
            }}
          >
            BO Value in {isMillions ? "Millions" : "Lakh"}
          </Typography>
        </Stack>
      </div>
    </foreignObject>
  );
};

// --- Shared Helper for Legend ---
const renderCustomLegend = ({ payload, cities }: any) => {
  if (!payload) return null;

  const filteredPayload = payload.filter((entry: any) =>
    cities.includes(entry.value || entry.name)
  );

  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: "10px",
      }}
    >
      {filteredPayload.map((entry: any) => (
        <div
          key={entry.value || entry.name}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          {/* Replaced custom GraphLegendIcon with a simple Box circle */}
          {/* <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: entry.color || entry.payload?.fill,
            }}
          /> */}
          <GraphLegendIcon color={entry.color || entry.payload?.fill} />
          <Typography
            sx={{
              color: entry.color || entry.payload?.fill,
              fontWeight: 400,
              fontSize: "16px",
            }}
          >
            {entry.value || entry.name}
          </Typography>
        </div>
      ))}
    </div>
  );
};

// --- Shared Helper for Tooltip ---
const CustomTooltip = ({ active, payload, label, isMillions }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "white",
          border: "1px solid #ccc",
          padding: "10px",
          borderRadius: "4px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        {label && (
          <p
            style={{
              margin: 0,
              fontWeight: "500",
              fontSize: "12px",
              marginBottom: "5px",
            }}
          >
            {label}
          </p>
        )}
        {payload.map((entry: any) =>
          entry.name === "Secondary" ? null : (
            <p
              key={entry.name}
              style={{
                margin: "2px 0",
                color: entry.color || entry.payload.fill,
                fontSize: "11px",
                fontWeight: "500",
              }}
            >
              {entry.name}: {Math.round(entry.value)} {isMillions ? "M" : "Lac"}
            </p>
          )
        )}
      </div>
    );
  }
  return null;
};

// --- Component: Line Graph ---
const LineGraphView = ({
  checked,
  graphData,
  isMillions,
  cities,
}: GraphProps) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart
        data={graphData}
        margin={{ top: 20, right: 20, bottom: 5, left: 20 }}
      >
        <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
        <XAxis dataKey="name" padding={{ left: 50, right: 50 }} />
        <YAxis
          tickLine={false}
          label={{
            content: (props: any) =>
              renderCustomYAxisLabel({ ...props, isMillions }),
          }}
        />

        <Line
          type="monotone"
          dataKey={cities[0]}
          stroke="transparent"
          strokeWidth={0}
          name={"Secondary"}
          yAxisId="right"
          hide={checked}
          dot={false}
          activeDot={false}
          legendType="none"
        />

        {cities.map((city) => (
          <Line
            key={city}
            type="monotone"
            dataKey={city}
            stroke={CITY_COLORS[city]}
            strokeWidth={2}
            name={city}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        ))}

        {!checked && (
          <YAxis
            yAxisId="right"
            orientation="right"
            type="number"
            tickLine={false}
          />
        )}

        <Legend
          align="center"
          content={(props) => renderCustomLegend({ ...props, cities })}
        />
        <Tooltip
          content={(props) => (
            <CustomTooltip {...props} isMillions={isMillions} />
          )}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

// --- Component: Bar Graph ---
const BarGraphView = ({
  checked,
  graphData,
  isMillions,
  cities,
}: GraphProps) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={graphData}
        margin={{ top: 20, right: 20, bottom: 5, left: 20 }}
      >
        <CartesianGrid stroke="#aaa" strokeDasharray="5 5" vertical={false} />
        <XAxis dataKey="name" />
        <YAxis
          tickLine={false}
          label={{
            content: (props: any) =>
              renderCustomYAxisLabel({ ...props, isMillions }),
          }}
        />

        {cities.map((city) => (
          <Bar
            key={city}
            dataKey={city}
            fill={CITY_COLORS[city]}
            name={city}
            radius={[4, 4, 0, 0]}
            barSize={20}
          />
        ))}

        {!checked && (
          <YAxis
            yAxisId="right"
            orientation="right"
            type="number"
            tickLine={false}
          />
        )}

        <Legend
          align="center"
          content={(props) => renderCustomLegend({ ...props, cities })}
        />
        <Tooltip
          cursor={{ fill: "transparent" }}
          content={(props) => (
            <CustomTooltip {...props} isMillions={isMillions} />
          )}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
// --- Component: Pie Graph ---
const PieGraphView = ({ graphData, isMillions, cities }: GraphProps) => {
  // Check if only one city is selected
  const isSingleCity = cities.length === 1;

  const pieData = useMemo(() => {
    if (isSingleCity) {
      // Logic for Single City: Show distribution across Days
      const city = cities[0];
      return graphData
        .map((entry) => ({
          name: entry.name, // e.g. "1 April"
          value: entry[city], // Value for that day
        }))
        .filter((item) => item.value > 0);
    } else {
      // Logic for Multiple Cities: Show aggregate total for each city
      return cities
        .map((city) => {
          const total = graphData.reduce(
            (acc, curr) => acc + (curr[city] || 0),
            0
          );
          return {
            name: city,
            value: total,
          };
        })
        .filter((item) => item.value > 0);
    }
  }, [graphData, cities, isSingleCity]);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <PieChart margin={{ top: 20, right: 20, bottom: 5, left: 20 }}>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          innerRadius={80}
          outerRadius={120}
          paddingAngle={5}
          dataKey="value"
        >
          {pieData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              // Use Day colors if single city, otherwise use City colors
              fill={
                isSingleCity
                  ? DAY_COLORS[index % DAY_COLORS.length]
                  : CITY_COLORS[entry.name]
              }
              strokeWidth={0}
            />
          ))}
        </Pie>
        <Tooltip
          content={(props) => (
            <CustomTooltip {...props} isMillions={isMillions} />
          )}
        />
        {/* Pass showAll={isSingleCity} so the legend shows the days instead of trying to filter by city names */}
        <Legend
          align="center"
          content={(props) =>
            renderCustomLegend({ ...props, cities, showAll: isSingleCity })
          }
        />
      </PieChart>
    </ResponsiveContainer>
  );
};
// --- Main Export ---
export default function Graph(props: GraphProps) {
  const { graphType = "Line" } = props;

  switch (graphType) {
    case "Bar":
      return <BarGraphView {...props} />;
    case "Pie":
      return <PieGraphView {...props} />;
    case "Line":
    default:
      return <LineGraphView {...props} />;
  }
}
