'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    // Override the default gray background globally here
    background: {
      default: '#F9FAFB', // The light gray for the whole page
      paper: '#F3F5F6',   // The slightly darker gray for your tab container
    },
    text: {
      primary: '#013365', // Dark gray/black
      disabled: '#949DA7', // Muted gray
      secondary: '#01458E',
    },
  },
  // You can also set global font settings here
  typography: {
    fontFamily: 'Roboto',
  },
});

export default theme;