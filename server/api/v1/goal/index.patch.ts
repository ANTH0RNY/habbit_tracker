import { GoalStatus } from '~~/shared/types/enums'
import * as z from 'zod'
import { db } from '@nuxthub/db'
import { eq, and } from 'drizzle-orm'
import { goals } from '#server/db/schema/goal'

const validationSchema = z.object({
  id: z.uuid(),
  name: z
    .string()
    .min(1)
    .optional(),
  startMonth: z
    .string()
    .regex(/^\d{4}-\d{2}(-\d{2})?$/, 'Invalid month format')
    .refine((val) => {
      const date = new Date(val)
      const now = new Date()
      const answer = date.getFullYear() > now.getFullYear()
        || (date.getFullYear() === now.getFullYear() && date.getMonth() >= now.getMonth())

      return answer
    })
    .optional(),
  durationMonths: z
    .number('This is required')
    .int()
    .positive()
    .min(1, { message: 'Your goal needs at least a month' })
    .optional(),
  description: z.string().optional(),
  notes: z.string().optional(),
  status: z.enum(GoalStatus).optional()
})

export default defineAuthedEventHandler(async (event) => {
  const { id, name, startMonth, durationMonths, description, status, notes } = await readValidatedBody(event, validationSchema.parse)
  const user = event.context.user
  const existingGoal = (await db.select().from(goals).where(
    and(
      eq(goals.id, id),
      eq(goals.created_by, user.id)
    )
  ).limit(1))[0]
  if (!existingGoal) {
    throw createError({
      status: 400,
      message: 'Bad request'
    })
  }
  const result = await db.update(goals).set({
    name: name ?? existingGoal.name,
    startMonth: startMonth ?? existingGoal.startMonth,
    durationMonths: durationMonths ?? existingGoal.durationMonths,
    description: description ?? existingGoal.description,
    notes: notes ?? existingGoal.notes,
    status: status ?? existingGoal.status
  }).where(eq(goals.id, id)).returning()
  return result[0]
})
