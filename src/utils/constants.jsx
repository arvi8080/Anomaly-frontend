// src/utils/constants.jsx

// API Base URL (change according to environment)
export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5002/api";

// Theme Colors
export const COLORS = {
  primary: "#1976d2",
  secondary: "#9c27b0",
  success: "#4caf50",
  warning: "#ff9800",
  danger: "#f44336",
  lightGray: "#f5f5f5",
};

// User Roles
export const USER_ROLES = {
  ADMIN: "admin",
  USER: "user",
};

// Budget Categories
export const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Healthcare",
  "Education",
  "Travel",
  "Entertainment",
  "Others",
];

// Messages
export const MESSAGES = {
  LOGIN_SUCCESS: "Login successful! Redirecting...",
  REGISTER_SUCCESS: "Account created successfully! Please log in.",
  ERROR_GENERIC: "Something went wrong, please try again later.",
  UNAUTHORIZED: "You are not authorized to access this resource.",
};

// Chart Settings
export const CHART_OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
      labels: { color: "#333", font: { size: 14 } },
    },
  },
};

//LocalStorage Keys
export const STORAGE_KEYS = {
  TOKEN: "finance_token",
  USER: "finance_user",
  THEME: "finance_theme",
};
