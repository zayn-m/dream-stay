import dayjs from "dayjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { bookings, type Booking } from "@/db/schema";
import { getBookingByCode } from "./get";

export class BookingNotFoundError extends Error {
  constructor() {
    super("No booking found with this code");
    this.name = "BookingNotFoundError";
  }
}

export class CannotCancelError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CannotCancelError";
  }
}

export const cancelBooking = async (code: string): Promise<Booking> => {
  const booking = await getBookingByCode(code);
  if (!booking) throw new BookingNotFoundError();

  if (booking.status === "cancelled") {
    throw new CannotCancelError("This booking is already cancelled");
  }

  const today = dayjs().format("YYYY-MM-DD");
  if (booking.checkIn <= today) {
    throw new CannotCancelError("Bookings can't be cancelled on or after check-in day");
  }

  const [updated] = await db
    .update(bookings)
    .set({ status: "cancelled" })
    .where(eq(bookings.id, booking.id))
    .returning();

  return updated;
};
