'use client';

import { createTheme } from '@mui/material/styles';

const customColors = {
  darkTeal: '#1E3A4A',
  darkTealSecondary: '#1E323D',
  darkTealTertiary: '#2C475A',
  darkTealQuaternary: '#2D4654',
  green: '#6FCF97',
  greenHover: '#5DB885',
  greenDisabled: 'rgba(111, 207, 151, 0.5)',
  white: '#FFFFFF',
  grayLight: '#B0B0B0',
  grayMedium: '#E0E0E0',
  grayDark: '#666666',
  grayBackground: '#F5F5F5',
  error: '#FF6B6B',
  black: '#000000',
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: customColors.green,
      dark: customColors.greenHover,
      light: customColors.greenDisabled,
    },
    secondary: {
      main: customColors.darkTeal,
      dark: customColors.darkTealSecondary,
      light: customColors.darkTealTertiary,
    },
    background: {
      default: customColors.grayBackground,
      paper: customColors.white,
    },
    text: {
      primary: customColors.black,
      secondary: customColors.grayDark,
      disabled: customColors.grayLight,
    },
    error: {
      main: customColors.error,
    },
  },
  typography: {
    fontFamily: 'sans-serif',
  },
  customColors,
});

declare module '@mui/material/styles' {
  interface Theme {
    customColors: typeof customColors;
  }
  interface ThemeOptions {
    customColors?: typeof customColors;
  }
}

export default theme;
