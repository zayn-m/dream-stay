"use client";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "@/theme/theme";
import { ManageDialogProvider } from "@/context/ManageDialogContext";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ManageDialogProvider>{children}</ManageDialogProvider>
    </ThemeProvider>
  );
}
