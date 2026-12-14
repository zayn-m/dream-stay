"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import axios from "axios";
import type { Dayjs } from "dayjs";
import type { RoomDTO } from "@/types/room";
import type { BookingFieldErrors, CreateBookingInput } from "@/server/bookings/schema";

export interface BookingDialogProps {
  open: boolean;
  room: RoomDTO | null;
  checkIn: Dayjs | null;
  checkOut: Dayjs | null;
  onClose: () => void;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; booking: BookingCreatedResponse }
  | { status: "error"; message: string; fields: BookingFieldErrors };

interface BookingCreatedResponse {
  confirmationCode: string;
  roomId: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail: string;
  status: "confirmed" | "cancelled";
}
interface BookingErrorResponse {
  error: string;
  message: string;
  fields?: BookingFieldErrors;
}

const API_DATE_FORMAT = "YYYY-MM-DD";
const DISPLAY_DATE_FORMAT = "ddd, DD MMM YYYY";

export default function BookingDialog({ open, room, checkIn, checkOut, onClose }: BookingDialogProps) {
  const [guests, setGuests] = useState<1 | 2>(1);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  if (!room || !checkIn || !checkOut) return null;

  const nights = checkOut.diff(checkIn, "day");
  const submitting = state.status === "submitting";
  const fieldErrors = state.status === "error" ? state.fields : {};
  const fieldError = (name: keyof CreateBookingInput) => fieldErrors[name]?.[0];

  const otherErrors = [fieldError("roomId"), fieldError("checkIn"), fieldError("checkOut")].filter(
    (msg): msg is string => Boolean(msg),
  );

  const handleClose = () => {
    if (submitting) return;
    setState({ status: "idle" });
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState({ status: "submitting" });

    const payload = {
      roomId: room.id,
      checkIn: checkIn.format(API_DATE_FORMAT),
      checkOut: checkOut.format(API_DATE_FORMAT),
      guests,
      guestName,
      guestEmail,
    };

    try {
      const res = await axios.post<BookingCreatedResponse>("/api/bookings", payload);
      setState({ status: "success", booking: res.data });
    } catch (err) {
      if (axios.isAxiosError<BookingErrorResponse>(err) && err.response) {
        setState({
          status: "error",
          message: err.response.data?.message ?? "Something went wrong",
          fields: err.response.data?.fields ?? {},
        });
      } else {
        setState({ status: "error", message: "Please try again.", fields: {} });
      }
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <DialogTitle>Book {room.name}</DialogTitle>

        <DialogContent>
          <Stack spacing={0.5} sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {checkIn.format(DISPLAY_DATE_FORMAT)} - {checkOut.format(DISPLAY_DATE_FORMAT)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {nights} {nights === 1 ? "night" : "nights"} · £{room.pricePerNight * nights} total
            </Typography>
          </Stack>
          <Divider sx={{ mb: 3 }} />

          {state.status === "success" ? (
            <Alert severity="success">
              <Typography variant="subtitle2" gutterBottom>
                Booking confirmed
              </Typography>
              <Typography variant="body2">Your confirmation code:</Typography>
              <Typography
                variant="h5"
                component="p"
                sx={{ fontFamily: "monospace", fontWeight: 700, letterSpacing: 2, my: 1 }}
              >
                {state.booking.confirmationCode}
              </Typography>
              <Typography variant="body2">
                Use this code to manage your booking.
              </Typography>
            </Alert>
          ) : (
            <Stack spacing={2.5}>
              {state.status === "error" && (
                <Alert severity="error">
                  {state.message}
                  {otherErrors.map((msg) => (
                    <Box key={msg}>* {msg}</Box>
                  ))}
                </Alert>
              )}

              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Guests
                </Typography>
                <ToggleButtonGroup
                  exclusive
                  value={guests}
                  onChange={(_, value: 1 | 2 | null) => value && setGuests(value)}
                  disabled={submitting}
                  size="small"
                >
                  <ToggleButton value={1}>1 guest</ToggleButton>
                  <ToggleButton value={2}>2 guests</ToggleButton>
                </ToggleButtonGroup>
                {fieldError("guests") && (
                  <Typography variant="caption" color="error" sx={{ display: "block", mt: 0.5 }}>
                    {fieldError("guests")}
                  </Typography>
                )}
              </Box>

              <TextField
                label="Full name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                error={Boolean(fieldError("guestName"))}
                helperText={fieldError("guestName")}
                disabled={submitting}
                autoComplete="name"
                fullWidth
              />
              <TextField
                label="Email"
                type="email"
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                error={Boolean(fieldError("guestEmail"))}
                helperText={fieldError("guestEmail")}
                disabled={submitting}
                autoComplete="email"
                fullWidth
              />
            </Stack>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          {state.status === "success" ? (
            <Button variant="contained" onClick={handleClose}>
              Done
            </Button>
          ) : (
            <>
              <Button onClick={handleClose} disabled={submitting}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : undefined}
              >
                {submitting ? "Sending…" : "Confirm booking"}
              </Button>
            </>
          )}
        </DialogActions>
      </Box>
    </Dialog>
  );
}
