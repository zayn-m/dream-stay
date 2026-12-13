import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { HERO_IMAGE } from "@/lib/rooms.data";

export default function Hero({ children }: { children?: React.ReactNode }) {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: 520, md: 600 },
        display: "flex",
        alignItems: "center",
        color: "common.white",
        backgroundImage: `linear-gradient(180deg, rgba(15,61,58,0.55) 0%, rgba(15,61,58,0.75) 100%), url(${HERO_IMAGE})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
        <Typography variant="h2" component="h1" sx={{ maxWidth: 720, mb: 2 }}>
        Your quiet escape by the Lake
        </Typography>
        <Typography variant="h6" component="p" sx={{ maxWidth: 560, fontWeight: 400, opacity: 0.9, mb: 4 }}>
          Three thoughtfully designed rooms, slow breakfasts and home-cooked dinners.
          Pick your dates and find your room.
        </Typography>
        {children}
      </Container>
    </Box>
  );
}
