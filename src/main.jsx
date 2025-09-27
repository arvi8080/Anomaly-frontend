import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Tailwind CSS
import './index.css';

// MUI imports
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Optional: Custom MUI theme
const theme = createTheme({
  palette: {
    mode: 'dark', // 'light' or 'dark'
    primary: {
      main: '#646cff', // example primary color
    },
    secondary: {
      main: '#535bf2', // example secondary color
    },
    background: {
      default: '#242424', // matches your custom CSS
      paper: '#1a1a1a',
    },
  },
  typography: {
    fontFamily: 'system-ui, Avenir, Helvetica, Arial, sans-serif',
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Normalizes CSS and applies MUI baseline */}
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
