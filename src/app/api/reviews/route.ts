import * as z from "zod";
import { createReviewSchema } from "@/server/reviews/schema";
import { CannotReviewError, createReview } from "@/server/reviews/create";
import { BookingNotFoundError } from "@/server/bookings/cancel";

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

  const parsed = createReviewSchema.safeParse(body);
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
    const review = await createReview(parsed.data);
    return Response.json(
      { rating: review.rating, comment: review.comment, createdAt: review.createdAt },
      { status: 201 },
    );
  } catch (err) {
    if (err instanceof BookingNotFoundError) {
      return Response.json({ error: "NOT_FOUND", message: err.message }, { status: 404 });
    }
    if (err instanceof CannotReviewError) {
      return Response.json({ error: "CANNOT_REVIEW", message: err.message }, { status: 409 });
    }
    console.error("[POST /api/reviews] failed:", err);
    return Response.json({ error: "SERVER_ERROR", message: "Something went wrong" }, { status: 500 });
  }
}
