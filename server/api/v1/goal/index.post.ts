import type { NewGoal } from '~~/shared/types/db'
import { GoalStatus } from '~~/shared/types/enums'
import * as z from 'zod'
import { db, schema } from '@nuxthub/db'

const validationSchema = z.object({
  name: z
    .string('Goal should have a name.')
    .min(1),
  startMonth: z
    .string()
    .regex(/^\d{4}-\d{2}(-\d{2})?$/, 'Invalid month format')
    .refine((val) => {
      const date = new Date(val)
      const now = new Date()
      const answer = date.getFullYear() > now.getFullYear()
        || (date.getFullYear() === now.getFullYear() && date.getMonth() >= now.getMonth())

      return answer
    }, 'Month must be current or in the future'),
  durationMonths: z
    .number('This is required')
    .int()
    .positive()
    .min(1, { message: 'Your goal needs at least a month' }),
  description: z.string().optional()

})

export default defineAuthedEventHandler(async (event) => {
  const { name, startMonth, durationMonths, description } = await readValidatedBody(event, validationSchema.parse)

  const user = event.context.user
  const newGoal: NewGoal = {
    name,
    description,
    status: GoalStatus.Active,
    startMonth,
    durationMonths,
    created_by: user.id
  }

  const createdGoal = await db.insert(schema.goals).values(newGoal).returning()
  return createdGoal
})
