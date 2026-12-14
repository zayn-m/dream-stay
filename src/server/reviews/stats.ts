import { avg, count, eq } from "drizzle-orm";
import { db } from "@/db";
import { bookings, reviews } from "@/db/schema";

export interface RoomRating {
  average: number;
  count: number;
}

export const getRoomRatings = async (): Promise<Record<number, RoomRating>> => {
  const rows = await db
    .select({
      roomId: bookings.roomId,
      average: avg(reviews.rating),
      count: count(reviews.id),
    })
    .from(reviews)
    .innerJoin(bookings, eq(reviews.bookingId, bookings.id))
    .groupBy(bookings.roomId);

  const ratings: Record<number, RoomRating> = {};
  for (const row of rows) {
    ratings[row.roomId] = {
      average: Math.round(Number(row.average) * 10) / 10,
      count: row.count,
    };
  }
  return ratings;
};
