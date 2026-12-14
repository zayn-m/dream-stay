import { eq } from "drizzle-orm";
import { db } from "@/db";
import { reviews, type Review } from "@/db/schema";

export const getReviewByBookingId = async (bookingId: string): Promise<Review | null> => {
  const [review] = await db
    .select()
    .from(reviews)
    .where(eq(reviews.bookingId, bookingId))
    .limit(1);

  return review ?? null;
};
