import dayjs from "dayjs";
import { db } from "@/db";
import { reviews, type Booking, type Review } from "@/db/schema";
import { getBookingByCode } from "@/server/bookings/get";
import { BookingNotFoundError } from "@/server/bookings/cancel";
import { getReviewByBookingId } from "./get";
import type { CreateReviewInput } from "./schema";

export class CannotReviewError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CannotReviewError";
  }
}

export const getReviewBlockReason = (booking: Booking, existingReview: Review | null) => {
  if (booking.status === "cancelled") return "Cancelled bookings cannot be reviewed";
  if (existingReview) return "You've already reviewed this stay";
  const today = dayjs().format("YYYY-MM-DD");
  if (today < booking.checkOut) return "You can leave a review from your check-out day";

  return null;
};

export const createReview = async (input: CreateReviewInput): Promise<Review> => {
  const booking = await getBookingByCode(input.code);
  if (!booking) throw new BookingNotFoundError();

  const existing = await getReviewByBookingId(booking.id);
  const blockReason = getReviewBlockReason(booking, existing);
  if (blockReason) throw new CannotReviewError(blockReason);

  try {
    const [review] = await db
      .insert(reviews)
      .values({ bookingId: booking.id, rating: input.rating, comment: input.comment })
      .returning();
    return review;
  } catch (err) {
    throw new CannotReviewError("Internal server error");
  }
};
