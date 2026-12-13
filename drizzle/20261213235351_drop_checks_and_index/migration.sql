ALTER TABLE "bookings" DROP CONSTRAINT "bookings_guests_check";--> statement-breakpoint
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_status_check";--> statement-breakpoint
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_dates_check";--> statement-breakpoint
DROP INDEX "idx_bookings_room_dates";