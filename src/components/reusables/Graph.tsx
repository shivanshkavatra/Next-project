import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GraphLegendIcon, GraphYAxisIcon } from "./icons";
import { Stack, Typography } from "@mui/material";
// import { GraphData } from "../../types"; // Assuming this type is flexible or you update it to Record<string, any>
import {CITY_COLORS} from "../../constants/cityColors";


export default function LineGraph({
  checked,
  graphData,
  isMillions,
  cities = [], // Default to empty array
}: {
  checked: boolean;
  graphData: any[];
  isMillions: boolean;
  cities: string[];
}) {
  
  const renderCustomLegend = ({ payload }: { payload?: any }) => {
    if (!payload) return null;

    // Filter legend items to only show currently selected cities
    const filteredPayload = payload.filter((entry: any) =>
      cities.includes(entry.value)
    );

    return (
      <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
        {filteredPayload.map((entry: any) => (
          <div
            key={entry.value}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "3px",
            }}
          >
            <GraphLegendIcon color={entry.color} /> {/* You might want to colorize this icon based on entry.color */}
            <Typography
              sx={{
                color: entry.color,
                fontWeight: 400,
                fontSize: "16px",
              }}
            >
              {entry.value}
            </Typography>
          </div>
        ))}
      </div>
    );
  };

  const renderCustomYAxisLabel = (props: any) => {
    const { viewBox } = props;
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
            <GraphYAxisIcon />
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

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            backgroundColor: "white",
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "4px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <p style={{ margin: 0, fontWeight: "500", fontSize: "12px", marginBottom: "5px" }}>
            {label}
          </p>
          {payload.map((entry: any) => (entry.name === 'Secondary' ? null : (
            <p
              key={entry.name}
              style={{
                margin: "2px 0",
                color: entry.color,
                fontSize: "11px",
                fontWeight: "500",
              }}
            >
              {entry.name}: {entry.value} {isMillions ? "M" : "Lac"}
            </p>
          )))}
        </div>
      );
    }
    return null;
  };

  return (
    <Stack direction={"row"}>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={graphData}
          margin={{
            top: 20,
            right: 20,
            bottom: 5,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
          <XAxis dataKey="name" padding={{ left: 50, right: 50 }} />
          <YAxis
            tickLine={false}
            label={{
              content: renderCustomYAxisLabel,
            }}
          />

          <Line
            type="monotone"
            dataKey={cities[0]} // Just showing the first city as secondary for demo
            stroke="#0088ffff"
            strokeWidth={0}
            // strokeDasharray="5 5"
            name={'Secondary'}
            yAxisId="right"
            hide={checked}
          />

          {/* Render a Line for each selected city */}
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

          {/* Secondary Axis/Line logic (controlled by 'checked' prop) */}
          {!checked && (
            <YAxis
              yAxisId="right"
              orientation="right"
              type="number"
              tickLine={false}
            />
          )}
          {/* Example secondary line, strictly tied to 'checked' state */}
          

          <Legend align="center" content={renderCustomLegend} />
          <Tooltip content={<CustomTooltip />} />
        </LineChart>
      </ResponsiveContainer>
    </Stack>
  );
}