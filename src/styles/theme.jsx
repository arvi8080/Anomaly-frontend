import { createTheme } from '@mui/material/styles';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9', // Light blue for primary actions
    },
    secondary: {
      main: '#f48fb1', // Light pink for accents
    },
    background: {
      default: '#121212', // Main app background
      paper: '#1d1d1d',   // Cards, modals, containers
    },
    text: {
      primary: '#ffffff',
      secondary: '#b3b3b3',
    },
    success: {
      main: '#4caf50',
    },
    warning: {
      main: '#ff9800',
    },
    error: {
      main: '#f44336',
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 600 },
    h3: { fontWeight: 500 },
    h4: { fontWeight: 500 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 400 },
    body1: { color: '#e0e0e0' },
    body2: { color: '#b3b3b3' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          transition: 'all 0.3s ease',
          '&:hover': {
            opacity: 0.9,
          },
          '&:active': {
            transform: 'scale(0.98)',
          },
        },
        containedPrimary: {
          color: '#121212',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#1d1d1d',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardSuccess: {
          backgroundColor: '#233524',
          color: '#4caf50',
        },
        standardError: {
          backgroundColor: '#4a1a1a',
          color: '#f44336',
        },
        standardWarning: {
          backgroundColor: '#4a3900',
          color: '#ff9800',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          color: '#e0e0e0',
          borderBottom: '1px solid #2c2c2c',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          color: '#fff',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& input': {
            color: '#fff',
          },
          '& label': {
            color: '#b3b3b3',
          },
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#333',
            },
            '&:hover fieldset': {
              borderColor: '#90caf9',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#90caf9',
            },
          },
        },
      },
    },
  },
});

export default darkTheme;
