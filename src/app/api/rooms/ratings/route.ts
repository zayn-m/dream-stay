import { getRoomRatings } from "@/server/reviews/stats";

export async function GET() {
  try {
    const ratings = await getRoomRatings();
    return Response.json({ ratings });
  } catch (err) {
    console.error("[GET /api/rooms/ratings] failed:", err);
    return Response.json({ error: "SERVER_ERROR", message: "Something went wrong" }, { status: 500 });
  }
}
