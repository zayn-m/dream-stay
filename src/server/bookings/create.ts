import { randomInt } from "node:crypto";
import { and, eq, gt, lt } from "drizzle-orm";
import { db } from "@/db";
import { bookings, type Booking } from "@/db/schema";
import type { CreateBookingInput } from "./schema";

export class RoomUnavailableError extends Error {
  constructor() {
    super("This room is already booked for some of these dates");
    this.name = "RoomUnavailableError";
  }
}

const generateConfirmationCode = () => {
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let code = "DS-";
  for (let i = 0; i < 6; i++) code += CODE_CHARS[randomInt(CODE_CHARS.length)];
  return code;
};

export const createBooking = async (input: CreateBookingInput): Promise<Booking> => {
  // manual check for overlapping bookings based on room and dates
  const clash = await db
    .select({ id: bookings.id })
    .from(bookings)
    .where(
      and(
        eq(bookings.roomId, input.roomId),
        eq(bookings.status, "confirmed"),
        lt(bookings.checkIn, input.checkOut),
        gt(bookings.checkOut, input.checkIn),
      ),
    )
    .limit(1);

  if (clash.length > 0) throw new RoomUnavailableError();
  const [booking] = await db
    .insert(bookings)
    .values({ ...input, confirmationCode: generateConfirmationCode() })
    .returning();

  return booking;
};