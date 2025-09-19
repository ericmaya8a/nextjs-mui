'use client';

import { createTheme } from '@mui/material/styles';
import { purple } from '@mui/material/colors';

const primary = {
  main: '#1976d2',
  light: '#42a5f5',
  dark: '#1565c0',
  contrastText: '#fff',
};

export const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    dark: true,
  },
  palette: {
    primary,
    secondary: purple,
  },
  typography: {
    fontFamily: 'var(--font-roboto)',
  },
});
