import React, { useEffect, useState } from "react";
import {
  Box, Typography, Grid, CircularProgress, Paper, Chip
} from "@mui/material";
import { getTransactions, getBudgets } from "../services/api";
import CryptoJS from "crypto-js";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// Anomaly scoring logic
const calculateAnomalyScore = (transaction) => {
  let score = 0;
  if (transaction.amount > 1000) score += 0.5;
  const rareCategories = ["Luxury", "Gadgets"];
  if (rareCategories.includes(transaction.category)) score += 0.3;
  const day = new Date(transaction.date).getDay();
  if (day === 0 || day === 6) score += 0.2;
  return Math.min(score, 1);
};

const decrypt = (cipher, secret) => {
  if (!cipher) return "";
  try {
    return CryptoJS.AES.decrypt(cipher, secret).toString(CryptoJS.enc.Utf8);
  } catch {
    return "";
  }
};

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const transData = await getTransactions();
      const budgetData = await getBudgets();
      setTransactions(transData);
      setBudgets(budgetData);
    } catch {
      setTransactions([]);
      setBudgets([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Calculate stats
  const totalSpending = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const activeBudgets = budgets.length;

  const anomalies = transactions.filter((t) => calculateAnomalyScore(t) > 0.7);
  const anomalyRate =
    transactions.length > 0
      ? ((anomalies.length / transactions.length) * 100).toFixed(1)
      : 0;

  // Pie chart data
  const pieData = [
    { name: "Expenses", value: totalSpending },
    { name: "Budgets", value: budgets.reduce((sum, b) => sum + Number(b.amount), 0) }
  ];

  const COLORS = ["#ff7043", "#42a5f5"];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      {isLoading ? (
        <CircularProgress />
      ) : (
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">Total Spending</Typography>
              <Typography variant="h4">{totalSpending}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">Active Budgets</Typography>
              <Typography variant="h4">{activeBudgets}</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">Anomaly Rate</Typography>
              <Typography variant="h4">{anomalyRate}%</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">Spending vs Budgets</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6">Recent Anomalies</Typography>
              {anomalies.length === 0 ? (
                <Typography>No anomalies detected.</Typography>
              ) : (
                anomalies.slice(0, 5).map((tx) => (
                  <Box key={tx._id} sx={{ mb: 1 }}>
                    <Typography>
                      {tx.category} - {tx.amount} on {new Date(tx.date).toLocaleDateString()}
                    </Typography>
                    {tx.notes && (
                      <Typography variant="body2" color="text.secondary">
                        Notes: {decrypt(tx.notes, import.meta.env.VITE_CRYPTO_SECRET || "finmanager")}
                      </Typography>
                    )}
                    <Chip label="Anomaly" color="error" size="small" />
                  </Box>
                ))
              )}
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default Dashboard;