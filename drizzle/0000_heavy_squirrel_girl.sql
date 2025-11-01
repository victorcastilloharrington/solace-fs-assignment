CREATE TABLE IF NOT EXISTS "advocates" (
	"id" serial PRIMARY KEY NOT NULL,
	"first_name" text NOT NULL,
	"last_name" text NOT NULL,
	"city" text NOT NULL,
	"degree" text NOT NULL,
	"payload" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"years_of_experience" integer NOT NULL,
	"phone_number" bigint NOT NULL,
	"created_at" timestamp DEFAULT CURRENT_TIMESTAMP
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "advocates_fulltext_idx" ON "advocates" USING gin ((to_tsvector('simple', "first_name") ||
        to_tsvector('simple', "last_name") ||
        to_tsvector('simple', "degree") ||
        to_tsvector('simple', "city")
    ));--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "advocates_yoe_idx" ON "advocates" USING btree ("years_of_experience");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "advocates_phone_idx" ON "advocates" USING btree ("phone_number");