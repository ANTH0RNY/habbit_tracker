ALTER TABLE "habit_items" ALTER COLUMN "goalId" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "avatar" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "habit_items" ADD CONSTRAINT "habit_items_name_goalId_unique" UNIQUE("name","goalId");