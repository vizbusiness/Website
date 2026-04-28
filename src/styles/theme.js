// theme.js
import { createTheme } from '@mui/material/styles';
import Typography from './typography';

let theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#B566FF', // Purple accent from navbar
      light: '#C885FF',
      dark: '#9A4DD9',
    },
    secondary: {
      main: '#B566FF', // Purple accent from navbar
      light: '#C885FF',
      dark: '#9A4DD9',
    },
    background: {
      default: '#030014', // Dark background
      paper: '#FFFFFF',
    },
    text: {
      primary: '#FFFFFF', // White text
      secondary: '#EFEDFD99', // Light gray text
    },
  },
  typography: {
    fontFamily: "'Aeonik Trial', system-ui, Avenir, Helvetica, Arial, sans-serif", 
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: "'Aeonik Trial', system-ui, Avenir, Helvetica, Arial, sans-serif",
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: "'Aeonik Trial', system-ui, Avenir, Helvetica, Arial, sans-serif",
          fontWeight: 600,
          fontSize: '0.875rem',
          lineHeight: 1.43,
          display: 'table-cell',
          verticalAlign: 'inherit',
          borderBottom: '1px solid rgba(224, 224, 224, 1)',
          textAlign: 'left',
          padding: '16px',
          color: 'rgba(0, 0, 0, 0.87)',
          position: 'relative',
        },
      },
    },
  },
});

// extend with custom typography variants
theme = createTheme(theme, {
  typography: {
    ...theme.typography,    
    ...Typography(theme),   // your custom typography file
  },
});

export { theme };
