"use client";

import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: "#1f5f5b",
      light: "#4a8a85",
      dark: "#0f3d3a",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#c9a66b",
      light: "#e3c99a",
      dark: "#9c7a40",
      contrastText: "#1b1b1b",
    },
    background: {
      default: "#faf8f4",
      paper: "#ffffff",
    },
    text: {
      primary: "#1d2524",
      secondary: "#5b6664",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 20 },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: "1px solid rgba(0, 0, 0, 0.08)",
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: "inherit" },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
