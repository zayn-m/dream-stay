CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"confirmation_code" varchar(12) NOT NULL UNIQUE,
	"room_id" integer NOT NULL,
	"guest_name" varchar(100) NOT NULL,
	"guest_email" varchar(255) NOT NULL,
	"guests" smallint NOT NULL,
	"check_in" date NOT NULL,
	"check_out" date NOT NULL,
	"status" varchar(20) DEFAULT 'confirmed' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "bookings_guests_check" CHECK ("guests" IN (1, 2)),
	CONSTRAINT "bookings_status_check" CHECK ("status" IN ('confirmed', 'cancelled')),
	CONSTRAINT "bookings_dates_check" CHECK ("check_out" > "check_in")
);
--> statement-breakpoint
CREATE INDEX "idx_bookings_room_dates" ON "bookings" ("room_id","check_in","check_out");