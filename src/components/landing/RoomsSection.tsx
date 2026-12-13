import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import RoomCard from "@/components/rooms/RoomCard";
import type { RoomDTO } from "@/types/room";

export default function RoomsSection({ rooms }: { rooms: RoomDTO[] }) {
  return (
    <Box component="section" id="rooms" sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: 64 }}>
      <Container maxWidth="lg">
        <Typography variant="overline" color="secondary.dark">
          Our rooms
        </Typography>
        <Typography variant="h3" component="h2" gutterBottom>
          Find your perfect room
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 5, maxWidth: 640 }}>
          Each room sleeps up to two guests and includes breakfast, Wi-Fi and
          access to the garden.
        </Typography>
        <Grid container spacing={3}>
          {rooms.map((room) => (
            <Grid key={room.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <RoomCard room={room} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
