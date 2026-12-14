"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import axios from "axios";
import dayjs from "dayjs";
import { ROOMS } from "@/lib/rooms.data";

export interface ManageDialogProps {
  open: boolean;
  onClose: () => void;
}
interface BookingDetails {
  confirmationCode: string;
  roomId: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestName: string;
  guestEmail: string;
  status: "confirmed" | "cancelled";
}

interface ApiErrorResponse {
  error: string;
  message: string;
}

type LookupState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "found"; booking: BookingDetails }
  | { status: "error"; message: string };

const DISPLAY_DATE_FORMAT = "ddd, DD MMM YYYY";

export default function ManageDialog({ open, onClose }: ManageDialogProps) {
  const [confirmationCode, setConfirmationCode] = useState("");
  const [state, setState] = useState<LookupState>({ status: "idle" });
  const submitting = state.status === "loading";

  const booking = state.status === "found" ? state.booking : {
    confirmationCode: "",
    roomId: 0,
    checkIn: "",
    checkOut: "",
    guests: 0,
    guestName: "",
    guestEmail: "",
    status: "confirmed",
  };

  const room = booking ? ROOMS.find((r) => r.id === booking.roomId) : null;
  const nights = booking ? dayjs(booking.checkOut).diff(dayjs(booking.checkIn), "day") : 0;
  const cancelled = booking?.status === "cancelled";

  const rows: [string, string][] = [
    ["Room", room?.name ?? `Room ${booking.roomId}`],
    ["Check-in", dayjs(booking.checkIn).format(DISPLAY_DATE_FORMAT)],
    ["Check-out", dayjs(booking.checkOut).format(DISPLAY_DATE_FORMAT)],
    ["Nights", String(nights)],
    ["Guests", String(booking.guests)],
    ["Name", booking.guestName],
    ["Email", booking.guestEmail],
  ];

  const reset = () => {
    setConfirmationCode("");
    setState({ status: "idle" });
  };

  const handleClose = () => {
    if (submitting) return;
    reset();
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState({ status: "loading" });

    try {
      const res = await axios.get<BookingDetails>("/api/bookings", {
        params: { code: confirmationCode },
      });
      setState({ status: "found", booking: res.data });
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response) {
        setState({
          status: "error",
          message: err.response.data?.message ?? "Something went wrong",
        });
      } else {
        setState({ status: "error", message: "Please try again." });
      }
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <DialogTitle>Manage Booking</DialogTitle>

        <DialogContent>
          <Stack spacing={0.5} sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Enter your confirmation code to manage your booking.
            </Typography>
          </Stack>
          <Divider sx={{ mb: 3 }} />

          {state.status === "found" ? (
            <Stack spacing={2}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Typography variant="h6" component="p">
                  {booking.confirmationCode}
                </Typography>
                <Chip
                  size="small"
                  label={cancelled ? "Cancelled" : "Confirmed"}
                  color={cancelled ? "default" : "success"}
                />
              </Stack>
              <Box
                sx={{
                  m: 0,
                  display: "grid",
                  gridTemplateColumns: "auto 1fr",
                  columnGap: 3,
                  rowGap: 1,
                }}
              >
                {rows.map(([label, value]) => (
                  <Box key={label} sx={{ display: "contents" }}>
                    <Typography variant="body2" color="text.secondary">
                      {label}
                    </Typography>
                    <Typography variant="body2" sx={{ m: 0 }}>
                      {value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Stack>
          ) : (
            <Stack spacing={2}>
              {state.status === "error" && (
                <Alert severity="error">{state.message}</Alert>
              )}
              <TextField
                label="Confirmation Code"
                placeholder="DS-7K3QX9"
                value={confirmationCode}
                onChange={(e) => setConfirmationCode(e.target.value)}
                disabled={submitting}
                autoComplete="off"
                autoFocus
                fullWidth
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          {state.status === "found" ? (
            <>
              <Button onClick={reset}>Look up another</Button>
              <Button variant="contained" onClick={handleClose}>
                Done
              </Button>
            </>
          ) : (
            <>
              <Button onClick={handleClose} disabled={submitting}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={submitting || !confirmationCode.trim()}
                startIcon={
                  submitting ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : undefined
                }
              >
                Submit
              </Button>
            </>
          )}
        </DialogActions>
      </Box>
    </Dialog>
  );
}
