import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "primary.dark", color: "primary.contrastText", mt: "auto" }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          sx={{ justifyContent: "space-between" }}
        >
          <Box sx={{ maxWidth: 360 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              Dream Stay
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              A small hotel with three rooms, a garden and a kitchen that
              cooks dinner every night for our guests.
            </Typography>
          </Box>
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <LocationOnIcon fontSize="small" />
              <Typography variant="body2">Lake District, UK</Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <EmailIcon fontSize="small" />
              <Typography variant="body2">hello@dreamstay.example</Typography>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <PhoneIcon fontSize="small" />
              <Typography variant="body2">+44 7599999999</Typography>
            </Stack>
          </Stack>
        </Stack>
        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.15)" }} />
      </Container>
    </Box>
  );
}
