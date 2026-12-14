import * as z from "zod";
import { confirmationCodeSchema } from "@/server/bookings/schema";

export const MAX_COMMENT_LENGTH = 1000;

export const createReviewSchema = z.object({
  code: confirmationCodeSchema,
  rating: z
    .number({ error: "Choose a rating from 1 to 5 stars" })
    .int({ error: "Choose a rating from 1 to 5 stars" })
    .min(1, { error: "Choose a rating from 1 to 5 stars" })
    .max(5, { error: "Choose a rating from 1 to 5 stars" }),
  comment: z
    .string({ error: "Please write a comment" })
    .trim()
    .min(1, { error: "Please write a comment" })
    .max(MAX_COMMENT_LENGTH, { error: `Keep it under ${MAX_COMMENT_LENGTH} characters` }),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
export type ReviewFieldErrors = Partial<Record<keyof CreateReviewInput, string[]>>;
