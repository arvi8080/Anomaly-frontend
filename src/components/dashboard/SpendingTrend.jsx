import React, { useMemo } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  Dot,
} from "recharts";

// Helper function: month names
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const ALERT_THRESHOLD = 400;

// Simple prediction: average of last 3 months
const predictNextMonth = (transactions) => {
  if (!transactions || transactions.length === 0) return 0;
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  const last3 = sorted.slice(-3);
  const avg = last3.reduce((sum, t) => sum + t.amount, 0) / last3.length;
  return Math.round(avg);
};

// Custom dot for predicted line
const PredictedDot = (props) => {
  const { cx, cy, payload } = props;
  const color = payload.predicted >= ALERT_THRESHOLD ? "red" : "green";
  return <circle cx={cx} cy={cy} r={6} fill={color} stroke="white" strokeWidth={2} />;
};

const SpendingTrend = ({ transactions }) => {
  const data = useMemo(() => {
    if (!transactions) return [];

    const monthlyMap = {};
    transactions.forEach((t) => {
      const date = new Date(t.date);
      const month = MONTHS[date.getMonth()];
      monthlyMap[month] = (monthlyMap[month] || 0) + t.amount;
    });

    const monthlyData = MONTHS.map((month) => ({
      name: month,
      spending: monthlyMap[month] || 0,
    }));

    const predictedValue = predictNextMonth(transactions);
    monthlyData.push({
      name: "Next",
      spending: monthlyData[monthlyData.length - 1].spending,
      predicted: predictedValue,
    });

    return monthlyData;
  }, [transactions]);

  return (
    <Card sx={{ bgcolor: "background.paper", boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          💸 Spending Trend (with Prediction)
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip
              formatter={(value, name) =>
                name === "predicted"
                  ? [`₹${value} (Predicted)`, name]
                  : [`₹${value}`, name]
              }
              labelStyle={{ fontWeight: "bold" }}
            />
            <Legend />

            <Line
              type="monotone"
              dataKey="spending"
              stroke="#1976d2"
              strokeWidth={3}
              activeDot={{ r: 6 }}
              name="Actual Spending"
            />

            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#f50057"
              strokeDasharray="5 5"
              strokeWidth={3}
              name="Predicted Spending"
              dot={<PredictedDot />}
            />

            <ReferenceLine
              y={ALERT_THRESHOLD}
              label="⚠️ Alert Threshold"
              stroke="red"
              strokeDasharray="3 3"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default SpendingTrend;
