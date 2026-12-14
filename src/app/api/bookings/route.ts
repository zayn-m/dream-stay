import * as z from "zod";
import { createBookingSchema } from "@/server/bookings/schema";
import { createBooking, RoomUnavailableError } from "@/server/bookings/create";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "INVALID_JSON", message: "Body must be valid JSON" },
      { status: 400 },
    );
  }

  const parsed = createBookingSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      {
        error: "VALIDATION_ERROR",
        message: "Please fix the highlighted fields",
        fields: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const booking = await createBooking(parsed.data);
    return Response.json(
      {
        confirmationCode: booking.confirmationCode,
        roomId: booking.roomId,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guests: booking.guests,
        guestName: booking.guestName,
        guestEmail: booking.guestEmail,
        status: booking.status,
      },
      { status: 201 },
    );
  } catch (err) {
    if (err instanceof RoomUnavailableError) {
      return Response.json({ error: "ROOM_UNAVAILABLE", message: err.message }, { status: 409 });
    }
    console.error("[POST /api/bookings] failed:", err);
    return Response.json({ error: "SERVER_ERROR", message: "Something went wrong" }, { status: 500 });
  }
}
