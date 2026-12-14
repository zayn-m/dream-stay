import "dotenv/config";
import dayjs from "dayjs";
import { and, eq, gt, like, lt, notLike } from "drizzle-orm";
import { db } from "../src/db";
import { bookings, reviews } from "../src/db/schema";
import { ROOMS } from "../src/lib/rooms.data";

type SeedBooking = {
  code: string;
  roomId: number;
  from: number;
  to: number;
  guests: 1 | 2;
  name: string;
  status: "confirmed" | "cancelled";
  review?: { rating: number; comment: string };
};

const SEED_CODE_PREFIX = "DS-SEED";

const SEED: SeedBooking[] = [
  { code: "DS-SEED01", roomId: 1, from: -40, to: -37, guests: 2, name: "Jon Doe", status: "confirmed",
    review: { rating: 5, comment: "Beautiful garden and the quietest night's sleep we've had in years." } },
  { code: "DS-SEED02", roomId: 2, from: -35, to: -31, guests: 2, name: "Liam Chen", status: "confirmed",
    review: { rating: 4, comment: "Stunning sunsets from the balcony. Breakfast could start a little earlier." } },
  { code: "DS-SEED03", roomId: 3, from: -30, to: -28, guests: 1, name: "Sofia Rossi", status: "confirmed",
    review: { rating: 4, comment: "Cosy loft, perfect for a solo weekend with a book." } },
  { code: "DS-SEED04", roomId: 1, from: -21, to: -18, guests: 2, name: "Noah Patel", status: "confirmed",
    review: { rating: 4, comment: "Lovely suite and friendly staff. The bathtub was a highlight." } },
  { code: "DS-SEED05", roomId: 2, from: -14, to: -12, guests: 1, name: "Olivia Brown", status: "confirmed",
    review: { rating: 5, comment: "The sea view is even better in person. Dinner was excellent." } },
  { code: "DS-SEED06", roomId: 3, from: -12, to: -9, guests: 2, name: "James Murphy", status: "confirmed",
    review: { rating: 2, comment: "Charming room but quite warm at night, and a bit small for two." } },
  { code: "DS-SEED07", roomId: 1, from: -7, to: -4, guests: 2, name: "Ava Garcia", status: "confirmed" },
  { code: "DS-SEED08", roomId: 2, from: -6, to: -4, guests: 1, name: "Lucas Martin", status: "cancelled" },
  { code: "DS-SEED09", roomId: 3, from: -1, to: 2, guests: 2, name: "Mia Johnson", status: "confirmed" },
  { code: "DS-SEED10", roomId: 1, from: 5, to: 8, guests: 2, name: "Ethan Davies", status: "confirmed" },
  { code: "DS-SEED11", roomId: 2, from: 10, to: 12, guests: 1, name: "Isla Thompson", status: "confirmed" },
  { code: "DS-SEED12", roomId: 3, from: 20, to: 25, guests: 2, name: "Leo Walker", status: "cancelled" },
];

const day = (offset: number) => dayjs().add(offset, "day").format("YYYY-MM-DD");
const emailFor = (name: string) => `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`;

async function main() {
  const roomIds = new Set(ROOMS.map((room) => room.id));
  let inserted = 0;
  let reviewCount = 0;
  const skipped: string[] = [];

  await db.transaction(async (tx) => {
    await tx.delete(bookings).where(like(bookings.confirmationCode, `${SEED_CODE_PREFIX}%`));

    for (const s of SEED) {
      if (!roomIds.has(s.roomId)) throw new Error(`${s.code}: room ${s.roomId} doesn't exist`);
      const checkIn = day(s.from);
      const checkOut = day(s.to);

      if (s.status === "confirmed") {
        const clash = await tx
          .select({ code: bookings.confirmationCode })
          .from(bookings)
          .where(
            and(
              eq(bookings.roomId, s.roomId),
              eq(bookings.status, "confirmed"),
              lt(bookings.checkIn, checkOut),
              gt(bookings.checkOut, checkIn),
              notLike(bookings.confirmationCode, `${SEED_CODE_PREFIX}%`),
            ),
          )
          .limit(1);
        if (clash.length > 0) {
          skipped.push(`${s.code} (clashes with ${clash[0].code} in room ${s.roomId})`);
          continue;
        }
      }

      const [booking] = await tx
        .insert(bookings)
        .values({
          confirmationCode: s.code,
          roomId: s.roomId,
          guestName: s.name,
          guestEmail: emailFor(s.name),
          guests: s.guests,
          checkIn,
          checkOut,
          status: s.status,
        })
        .returning({ id: bookings.id });
      inserted++;

      if (s.review) {
        await tx.insert(reviews).values({
          bookingId: booking.id,
          rating: s.review.rating,
          comment: s.review.comment,
          createdAt: dayjs(checkOut).hour(12).toDate(),
        });
        reviewCount++;
      }
    }
  });

  console.log(`Seeded ${inserted} bookings and ${reviewCount} reviews.`);
  for (const s of skipped) console.warn(`Skipped ${s}`);
}

main()
  .catch((err) => {
    console.error(err instanceof Error && err.message ? err.message : err);
    process.exitCode = 1;
  })
  .finally(() => db.$client.end());
