import * as z from "zod";
import dayjs from "dayjs";
import { ROOMS } from "@/lib/rooms.data";

const MAX_NIGHTS = 30;
const roomIds = ROOMS.map((room) => room.id);

export const createBookingSchema = z
  .object({
    roomId: z
      .number({ error: "Room is required" })
      .int()
      .refine((id) => roomIds.includes(id), { error: "Unknown room" }),
    checkIn: z.iso.date({ error: "Use the format YYYY-MM-DD" }),
    checkOut: z.iso.date({ error: "Use the format YYYY-MM-DD" }),
    guests: z.literal([1, 2], { error: "Guests must be 1 or 2" }),
    guestName: z
      .string({ error: "Name is required" })
      .trim()
      .min(1, { error: "Name is required" })
      .max(100, { error: "Name is too long" }),
    guestEmail: z
      .string({ error: "Email is required" })
      .trim()
      .toLowerCase()
      .pipe(z.email({ error: "Enter a valid email" }).max(255, { error: "Email is too long" })),
  })
  .superRefine((data, ctx) => {
    const isRealDate = (value: string) => z.iso.date().safeParse(value).success;

    if (isRealDate(data.checkIn) && isRealDate(data.checkOut)) {
      const today = dayjs().format("YYYY-MM-DD");
      const nights = dayjs(data.checkOut).diff(dayjs(data.checkIn), "day");

      if (data.checkIn < today) {
        ctx.addIssue({ code: "custom", path: ["checkIn"], message: "Check-in can't be in the past" });
      }
      if (nights < 1) {
        ctx.addIssue({ code: "custom", path: ["checkOut"], message: "Check-out must be after check-in" });
      } else if (nights > MAX_NIGHTS) {
        ctx.addIssue({ code: "custom", path: ["checkOut"], message: `Maximum stay is ${MAX_NIGHTS} nights` });
      }
    }

    const room = ROOMS.find((room) => room.id === data.roomId);
    if (room && data.guests > room.capacity) {
      ctx.addIssue({ code: "custom", path: ["guests"], message: `This room fits up to ${room.capacity} guests` });
    }
  });
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type BookingFieldErrors = Partial<Record<keyof CreateBookingInput, string[]>>;

export const confirmationCodeSchema = z
  .string({ error: "Confirmation code is required" })
  .trim()
  .toUpperCase()
  .regex(/^DS-[A-Z0-9]{6}$/, { error: "Codes look like DS-7K3QX9" });

export const updateBookingSchema = z.object({
  status: z.literal("cancelled", { error: 'Only { "status": "cancelled" } is supported' }),
});
