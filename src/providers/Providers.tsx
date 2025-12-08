'use client';

import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme/theme'; // Adjust path if needed

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaseline resets CSS using the theme settings above */}
      {children}
    </ThemeProvider>
  );
}