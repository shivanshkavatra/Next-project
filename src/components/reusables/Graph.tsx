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
import { CustomizedLabel, GraphLegendIcon, GraphYAxisIcon } from "./icons";
import { Paper, Stack, Typography } from "@mui/material";
import { GraphData } from "../../types";

export default function LineGraph({ checked, graphData, isMillions, city }: { checked: boolean, graphData: GraphData[], isMillions: boolean, city: string }) {
    const renderCustomLegend = ({ payload }: { payload?: any }) => {
      if (!payload) return null;

      const targetName = city || "Gurgaon";
        // console.log(payload.value);
      const filteredPayload = payload.filter(
        (entry: any) => entry.value === targetName
      );


    
      return (
        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          {filteredPayload.map((entry: any) => (
            <div
              key={entry.value}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "3px",
              }}
            >
              <GraphLegendIcon />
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
      //   console.log(viewBox);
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
              //   gap: "18px",
              transform: "rotate(-90deg)",
              transformOrigin: "center center",
              //   width: "120px",
              //   height: "120px",
              justifyContent: "center",
              //   backgroundColor: "red",
            }}
          >
            <Stack
              direction={"row"}
              alignItems={"center"}
              //   transform={"rotate(-90deg)"}
              //   transformOrigin={"center center"}
              gap={2}
              //   bgcolor={"red"}
              width={"240px"}
              height={"240px"}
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
            }}
          >
            <p style={{ margin: 0, fontWeight: "500", fontSize: "10px" }}>
              {label}
            </p>
            <p
              style={{
                margin: "5px 0 0 0",
                color: "#0088FE",
                fontSize: "11px",
                fontWeight: "400",
              }}
            >
              {city}: {payload[0].value}{isMillions ? "M" : "Lac"}
            </p>
          </div>
        );
      }
      return null;
    };

    // const prices = graphData.map(product => product.boValue);

  return (
    <Stack direction={"row"}>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          style={{}}
          data={graphData}
          margin={{
            top: 20,
            right: 20,
            bottom: 5,
            left: 20,
          }}
        >
          <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
          <Line
            type="monotone"
            dataKey={`boValue`}
            stroke="#0088FE"
            strokeWidth={1.2}
            name= {city || "Gurgaon"}
          />

          <XAxis dataKey="name" padding={{ left: 90, right: 90 }} />
          <YAxis
            // ticks={[0, 100, 200, 300, 400, 500]}
            tickLine={false}
            label={{
              content: renderCustomYAxisLabel,
            }}
            // domain={[Math.min(...prices), Math.max(...prices)]}
            // label={{
            //   content: <YAxisLabel />,
            //   position: "insideLeft",
            // }}
          />
          {!checked && (    
            <>
              <YAxis
                yAxisId="right"
                orientation="right"
                // ticks={[0, 100, 200, 300, 400, 500]}
                type="number"
                tickLine={false}
              />
            </>
          )}
          <Line
            type="monotone"
            dataKey={`boValue`}
            stroke="#0088FE"
            strokeWidth={1.2}
            name="Secondary Line"
            yAxisId="right"
            hide={checked}
          />
          {/* {!checked && (
            <>
              <Line
                type="monotone"
                dataKey={`boValue`}
                stroke="#0088FE"
                strokeWidth={1.2}
                name="Something"
                yAxisId="right"
              />
              
            </>
          )} */}

          <Legend align="center" content={renderCustomLegend} />
          <Tooltip content={<CustomTooltip />} />
        </LineChart>
      </ResponsiveContainer>
    </Stack>
  );
}
