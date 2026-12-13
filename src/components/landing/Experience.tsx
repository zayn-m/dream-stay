import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import SpaIcon from "@mui/icons-material/Spa";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

const FEATURES = [
  {
    Icon: RestaurantIcon,
    title: "Dinner at the hotel",
    text: "Our chef cooks a seasonal dinner every evening. Choose which nights you'd like to join.",
  },
  {
    Icon: SpaIcon,
    title: "Slow & quiet",
    text: "Only three rooms means no crowds just the garden, the sea breeze and a good book.",
  },
  {
    Icon: EventAvailableIcon,
    title: "Flexible booking",
    text: "Manage or cancel your booking online at any time before check-in.",
  },
];

export default function Experience() {
  return (
    <Box component="section" id="experience" sx={{ bgcolor: "background.paper", py: { xs: 8, md: 10 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {FEATURES.map(({ Icon, title, text }) => (
            <Grid key={title} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  bgcolor: "secondary.light",
                  color: "primary.dark",
                  display: "grid",
                  placeItems: "center",
                  mb: 2,
                }}
              >
                <Icon />
              </Box>
              <Typography variant="h6" gutterBottom>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {text}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
