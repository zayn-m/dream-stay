"use client";

import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import HotelIcon from "@mui/icons-material/Hotel";
import { useManageDialog } from "@/context/ManageDialogContext";

const NAV_LINKS = [
  { label: "Rooms", href: "/#rooms" },
  { label: "Experience", href: "/#experience" },
];

export default function Navbar() {
  const { openManageDialog } = useManageDialog();

  return (
    <AppBar
      position="sticky"
      sx={{
        borderBottom: "2px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "primary.main",
              textDecoration: "none",
              flexGrow: 1,
            }}
          >
            <HotelIcon />
            <Typography variant="h6" component="span" sx={{ fontWeight: 'bold' }}>
              Dream Stay
            </Typography>
          </Box>
          <Box sx={{ display: { sm: "flex" }, alignItems: "center", gap: 1 }}>
            {NAV_LINKS.map((link) => (
              <Button key={link.href} component={Link} href={link.href} color="inherit">
                {link.label}
              </Button>
            ))}
            <Button variant="contained" onClick={openManageDialog}>
              Manage booking
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
