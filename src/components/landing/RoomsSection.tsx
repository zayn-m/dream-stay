"use client";

import { Suspense, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import axios from "axios";
import DatePicker, { type DateRange } from "@/components/booking/DatePicker";
import BookingDialog from "@/components/booking/BookingDialog";
import RoomCard from "@/components/rooms/RoomCard";
import type { RoomDTO } from "@/types/room";
import type { RoomRating } from "@/server/reviews/stats";

const SUMMARY_FORMAT = "DD MMM";

function DatePickerFallback() {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ width: "100%" }}>
      <Skeleton variant="rounded" height={56} sx={{ flex: 1 }} />
      <Skeleton variant="rounded" height={56} sx={{ flex: 1 }} />
    </Stack>
  );
}

export default function RoomsSection({ rooms }: { rooms: RoomDTO[] }) {
  const [dates, setDates] = useState<DateRange>({ from: null, to: null });
  const [selectedRoom, setSelectedRoom] = useState<RoomDTO | null>(null);
  const [ratings, setRatings] = useState<Record<number, RoomRating> | null>(null);
  const { from, to } = dates;

  useEffect(() => {
    axios
      .get<{ ratings: Record<number, RoomRating> }>("/api/rooms/ratings")
      .then((res) => setRatings(res.data.ratings))
      .catch(() => {
        // nothing in ui to render if fail to load
      });
  }, []);

  return (
    <Box component="section" id="rooms" sx={{ py: { xs: 8, md: 10 }, scrollMarginTop: 64 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" component="h2" gutterBottom>
          Find your perfect room
        </Typography>

        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 5 }}>
          <Suspense fallback={<DatePickerFallback />}>
            <DatePicker value={dates} onChange={setDates} />
          </Suspense>
        </Paper>

        {from && to ? (
          <>
            <Typography variant="subtitle1" sx={{ mb: 3 }}>
              {rooms.length} rooms for {from.format(SUMMARY_FORMAT)} - {to.format(SUMMARY_FORMAT)}
            </Typography>
            <Grid container spacing={3}>
              {rooms.map((room) => (
                <Grid key={room.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <RoomCard
                    room={room}
                    rating={ratings ? (ratings[room.id] ?? null) : undefined}
                    onSelect={setSelectedRoom}
                  />
                </Grid>
              ))}
            </Grid>
          </>
        ) : (
          <Box sx={{ textAlign: "center", py: 6, color: "text.secondary" }}>
            <EventAvailableIcon sx={{ fontSize: 48, mb: 1, color: "primary.light" }} />
            <Typography>Select your dates to see our rooms.</Typography>
          </Box>
        )}
      </Container>

      <BookingDialog
        key={selectedRoom?.id ?? "closed"}
        open={selectedRoom !== null}
        room={selectedRoom}
        checkIn={from}
        checkOut={to}
        onClose={() => setSelectedRoom(null)}
      />
    </Box>
  );
}
