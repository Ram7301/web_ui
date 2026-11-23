'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FFC107', // amber/yellow - crane brand color
      contrastText: '#000000',
    },
    secondary: {
      main: '#1a1a1a',
      contrastText: '#ffffff',
    },
    background: {
      default: '#ffffff',
      paper: '#f5f5f5',
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#555555',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',
    h1: {
      fontWeight: 900,
      fontFamily: '"Roboto Condensed", "Arial Narrow", Arial, sans-serif',
    },
    h2: {
      fontWeight: 900,
      fontFamily: '"Roboto Condensed", "Arial Narrow", Arial, sans-serif',
    },
    h3: {
      fontWeight: 800,
      fontFamily: '"Roboto Condensed", "Arial Narrow", Arial, sans-serif',
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        },
      },
    },
  },
});

export default theme;
