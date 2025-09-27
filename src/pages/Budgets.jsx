import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  CircularProgress,
  Alert,
} from "@mui/material";
import { getBudgets } from "../services/api";
import AddBudget from "./AddBudget";
import CryptoJS from "crypto-js";

const SECRET_KEY = "FinanceManagerKey123";

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const data = await getBudgets();

      // 🔓 Decrypt category
      const decrypted = data.map((b) => ({
        ...b,
        category: CryptoJS.AES.decrypt(b.category, SECRET_KEY).toString(
          CryptoJS.enc.Utf8
        ),
      }));

      setBudgets(decrypted);
    } catch (err) {
      setError("❌ Failed to load budgets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Budgets
      </Typography>

      <AddBudget onSuccess={fetchBudgets} />

      {loading ? (
        <CircularProgress />
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {budgets.map((budget) => (
            <Grid item xs={12} md={6} key={budget._id}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="h6">{budget.category}</Typography>
                <Typography>₹ {budget.amount}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Budgets;
