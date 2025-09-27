import React, { useState } from "react";
import {
  Box, Button, TextField, MenuItem, Typography, Paper, Alert
} from "@mui/material";
import { addTransaction } from "../../services/api";
import CryptoJS from "crypto-js";

// Categories can be expanded as needed
const categories = [
  "Food", "Transport", "Shopping", "Bills", "Salary", "Investment", "Luxury", "Gadgets"
];

const types = [
  { value: "income", label: "Income" },
  { value: "expense", label: "Expense" }
];

const AddTransaction = ({ onSuccess }) => {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    merchant: "",
    date: new Date().toISOString().slice(0, 10),
    notes: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    // Basic validation
    if (!form.amount || !form.category || !form.type) {
      setError("Amount, category, and type are required.");
      return;
    }
    // Encrypt sensitive fields before sending
    const secret = import.meta.env.VITE_CRYPTO_SECRET || "finmanager";
    const encrypted = {
      ...form,
      notes: form.notes
        ? CryptoJS.AES.encrypt(form.notes, secret).toString()
        : "",
      merchant: form.merchant
        ? CryptoJS.AES.encrypt(form.merchant, secret).toString()
        : ""
    };
    try {
      await addTransaction(encrypted);
      setSuccess("Transaction added!");
      setForm({
        amount: "",
        category: "",
        type: "expense",
        merchant: "",
        date: new Date().toISOString().slice(0, 10),
        notes: ""
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.toString());
    }
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>Add Transaction</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          label="Amount"
          name="amount"
          type="number"
          value={form.amount}
          onChange={handleChange}
          required
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          select
          label="Category"
          name="category"
          value={form.category}
          onChange={handleChange}
          required
          fullWidth
          sx={{ mb: 2 }}
        >
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>{cat}</MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="Type"
          name="type"
          value={form.type}
          onChange={handleChange}
          required
          fullWidth
          sx={{ mb: 2 }}
        >
          {types.map((t) => (
            <MenuItem key={t.value} value={t.value}>{t.label}</MenuItem>
          ))}
        </TextField>
        <TextField
          label="Merchant"
          name="merchant"
          value={form.merchant}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          label="Date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          fullWidth
          sx={{ mb: 2 }}
          InputLabelProps={{ shrink: true }}
        />
        <TextField
          label="Notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          fullWidth
          multiline
          rows={2}
          sx={{ mb: 2 }}
        />
        <Button type="submit" variant="contained" color="primary">Add</Button>
      </Box>
    </Paper>
  );
};

export default AddTransaction;