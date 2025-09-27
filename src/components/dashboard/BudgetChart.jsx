import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, Typography } from "@mui/material";

// 📊 Sample Mock Data (replace with API later)
const data = [
  { month: "Jan", budget: 2000, expense: 1800 },
  { month: "Feb", budget: 2200, expense: 2500 },
  { month: "Mar", budget: 2500, expense: 2100 },
  { month: "Apr", budget: 2700, expense: 3200 },
  { month: "May", budget: 3000, expense: 2800 },
  { month: "Jun", budget: 3200, expense: 3100 },
];

const BudgetChart = () => {
  return (
    <Card sx={{ minWidth: 300, boxShadow: 3, bgcolor: "background.paper" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          📊 Budget vs Expenses
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="budget"
              stroke="#4CAF50"
              strokeWidth={3}
              activeDot={{ r: 8 }}
            />
            <Line
              type="monotone"
              dataKey="expense"
              stroke="#F44336"
              strokeWidth={3}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default BudgetChart;
