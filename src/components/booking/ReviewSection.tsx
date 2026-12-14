"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import axios from "axios";
import dayjs from "dayjs";
import { MAX_COMMENT_LENGTH, type ReviewFieldErrors } from "@/server/reviews/schema";

export interface BookingReview {
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewSectionProps {
  confirmationCode: string;
  checkOut: string;
  cancelled: boolean;
  review: BookingReview | null;
  canReview: boolean;
  onReviewed: (review: BookingReview) => void;
}

interface ApiErrorResponse {
  error: string;
  message: string;
  fields?: ReviewFieldErrors;
}

type FormState =
  | { status: "closed" }
  | { status: "open" }
  | { status: "submitting" }
  | { status: "error"; message: string; fields: ReviewFieldErrors };

const DISPLAY_DATE_FORMAT = "ddd, DD MMM YYYY";

export default function ReviewSection({
  confirmationCode,
  checkOut,
  cancelled,
  review,
  canReview,
  onReviewed,
}: ReviewSectionProps) {
  const [form, setForm] = useState<FormState>({ status: "closed" });
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState("");

  if (cancelled && !review) return null;

  const submitting = form.status === "submitting";
  const fieldErrors = form.status === "error" ? form.fields : {};

  const handleSubmit = async () => {
    setForm({ status: "submitting" });
    try {
      const res = await axios.post<BookingReview>("/api/reviews", {
        code: confirmationCode,
        rating,
        comment,
      });
      onReviewed(res.data);
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err) && err.response) {
        setForm({
          status: "error",
          message: err.response.data?.message ?? "Something went wrong",
          fields: err.response.data?.fields ?? {},
        });
      } else {
        setForm({ status: "error", message: "Please try again.", fields: {} });
      }
    }
  };

  return (
    <Box>
      <Divider sx={{ my: 1 }} />

      {review ? (
        <Stack spacing={0.5}>
          <Rating value={review.rating} readOnly size="small" />
          <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
            {review.comment}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Reviewed on {dayjs(review.createdAt).format(DISPLAY_DATE_FORMAT)}
          </Typography>
        </Stack>
      ) : !canReview ? (
        <Typography variant="body2" color="text.secondary">
          You can review your stay from {dayjs(checkOut).format(DISPLAY_DATE_FORMAT)}.
        </Typography>
      ) : form.status === "closed" ? (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            How was your stay?
          </Typography>
          <Button variant="outlined" onClick={() => setForm({ status: "open" })}>
            Leave a review
          </Button>
        </Stack>
      ) : (
        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Leave a review</Typography>
          {form.status === "error" && <Alert severity="error">{form.message}</Alert>}

          <Box>
            <Rating
              value={rating}
              onChange={(_, value) => setRating(value)}
              disabled={submitting}
              size="large"
            />
            {fieldErrors.rating?.[0] && (
              <Typography variant="caption" color="error" sx={{ display: "block" }}>
                {fieldErrors.rating[0]}
              </Typography>
            )}
          </Box>

          <TextField
            label="Your comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={submitting}
            error={Boolean(fieldErrors.comment?.[0])}
            helperText={fieldErrors.comment?.[0] ?? `${comment.length}/${MAX_COMMENT_LENGTH}`}
            slotProps={{ htmlInput: { maxLength: MAX_COMMENT_LENGTH } }}
            multiline
            minRows={3}
            fullWidth
          />

          <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
            <Button onClick={() => setForm({ status: "closed" })} disabled={submitting}>
              Not now
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={submitting}
              startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : undefined}
            >
              {submitting ? "Sending…" : "Submit review"}
            </Button>
          </Stack>
        </Stack>
      )}
    </Box>
  );
}
