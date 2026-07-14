import { db } from "@nuxthub/db"
import { habitItems } from "#server/db/schema/habitItem"
import { goals } from "#server/db/schema/goal";
import { and, eq, sql } from "drizzle-orm";
import { z } from 'zod'
import { HabitItem } from "~~/shared/types/db";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format')
  .refine((val) => {
    const [y, m, d] = val.split('-').map(Number)
    const date = new Date(Date.UTC(y!, m! - 1, d))
    return (
      date.getUTCFullYear() === y &&
      date.getUTCMonth() === m! - 1 &&
      date.getUTCDate() === d
    )
  }, 'Invalid calendar date')
  .optional()
  .transform((val) => val ?? new Date().toISOString().slice(0, 10))

const validGoalsQuerySchema = z.object({
  date: dateSchema, // date must be of `YYYY-MM-DD` format
})

export default defineAuthedEventHandler(async (event) => {
  const user = event.context.user;
  const result = await getValidatedQuery(event, validGoalsQuerySchema.safeParse)
  if (!result.success) {
    throw createError({
      status: 400,
      message: result.error.issues[0]?.message ?? "Invalid query"
    })
  }
  const checkDate = result.data.date

  const habits: HabitItem[] = await db.select({
    id: habitItems.id,
    name: habitItems.name,
    notes: habitItems.notes,
    dataType: habitItems.dataType,
    graphType: habitItems.graphType,
    status: habitItems.status,
    goalId: habitItems.goalId,
    created_at: habitItems.created_at,
    created_by: habitItems.created_by

  }).from(habitItems).innerJoin(goals, eq(goals.id, habitItems.goalId)).where(and(
    eq(habitItems.created_by, user.id),
    eq(goals.status, GoalStatus.Active),
    eq(habitItems.status, HabitStatus.Active),
    sql`${checkDate}::date >= ${goals.startMonth}::date`,
    sql`${checkDate}::date < ${goals.startMonth}::date + (${goals.durationMonths} || ' months')::interval`
  ))
  return habits
})
