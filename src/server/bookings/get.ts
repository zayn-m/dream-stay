import { eq } from "drizzle-orm";
import { db } from "@/db";
import { bookings, type Booking } from "@/db/schema";

export const getBookingByCode = async (code: string): Promise<Booking | null> => {
  const [booking] = await db
    .select()
    .from(bookings)
    .where(eq(bookings.confirmationCode, code))
    .limit(1);

  return booking ?? null;
};
