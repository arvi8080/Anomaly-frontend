import React, { useState } from "react";
import { Box, TextField, Button, Alert } from "@mui/material";
import { addBudget } from "../services/api";
import CryptoJS from "crypto-js";

const SECRET_KEY = "FinanceManagerKey123";

const AddBudget = ({ onSuccess }) => {
  const [form, setForm] = useState({ category: "", amount: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.category || !form.amount) {
      setError("All fields are required");
      return;
    }

    try {
      // 🔒 Encrypt category before sending
      const encryptedCategory = CryptoJS.AES.encrypt(
        form.category,
        SECRET_KEY
      ).toString();

      const budgetData = {
        category: encryptedCategory,
        amount: Number(form.amount),
      };

      await addBudget(budgetData);
      setSuccess("✅ Budget added successfully!");
      setForm({ category: "", amount: "" });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError("❌ Failed to add budget");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ mt: 2, p: 2, bgcolor: "background.paper", borderRadius: 2 }}
    >
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      <TextField
        fullWidth
        label="Category"
        name="category"
        value={form.category}
        onChange={handleChange}
        margin="normal"
      />
      <TextField
        fullWidth
        type="number"
        label="Amount (₹)"
        name="amount"
        value={form.amount}
        onChange={handleChange}
        margin="normal"
      />
      <Button type="submit" variant="contained" sx={{ mt: 2 }}>
        Add Budget
      </Button>
    </Box>
  );
};

export default AddBudget;
