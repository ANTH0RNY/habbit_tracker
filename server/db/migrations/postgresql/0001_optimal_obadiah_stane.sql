CREATE TYPE "public"."habit_data_type" AS ENUM('BOOL', 'DURATION', 'NUMBER');--> statement-breakpoint
CREATE TYPE "public"."habit_graph_type" AS ENUM('PIE_CHART', 'LINE_GRAPH');--> statement-breakpoint
CREATE TYPE "public"."habit_status" AS ENUM('ACTIVE', 'PAUSED');--> statement-breakpoint
CREATE TABLE "habit_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"notes" text,
	"dataType" "habit_data_type" NOT NULL,
	"graphType" "habit_graph_type",
	"status" "habit_status" DEFAULT 'ACTIVE' NOT NULL,
	"goalId" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"created_by" uuid
);
--> statement-breakpoint
ALTER TABLE "habit_items" ADD CONSTRAINT "habit_items_goalId_goals_id_fk" FOREIGN KEY ("goalId") REFERENCES "public"."goals"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "habit_items" ADD CONSTRAINT "habit_items_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "goals" ADD CONSTRAINT "goals_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;