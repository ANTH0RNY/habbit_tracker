ALTER TABLE "habit_items" ALTER COLUMN "dataType" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."habit_data_type";--> statement-breakpoint
CREATE TYPE "public"."habit_data_type" AS ENUM('BOOLEAN', 'DURATION', 'NUMBER');--> statement-breakpoint
ALTER TABLE "habit_items" ALTER COLUMN "dataType" SET DATA TYPE "public"."habit_data_type" USING "dataType"::"public"."habit_data_type";--> statement-breakpoint
ALTER TABLE "goals" ALTER COLUMN "created_by" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "habit_items" ALTER COLUMN "created_by" SET NOT NULL;