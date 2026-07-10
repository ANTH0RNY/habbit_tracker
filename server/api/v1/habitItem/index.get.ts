import { db } from '@nuxthub/db'
import { habitItems } from "#server/db/schema/habitItem"
import { eq, and } from 'drizzle-orm'
// import * as z from 'zod'

// const querySchema = z.object({
//   goal: z.string().optional
// })

export default defineAuthedEventHandler(async (event) => {
  const user = event.context.user
  const conditions = [
    eq(habitItems.created_by, user.id)
  ]
  const query = getQuery(event)
  const goal = query.goal as string | undefined
  if (goal) conditions.push(eq(habitItems.goalId, goal))

  return await db.select().from(habitItems).where(
    and(...conditions)
  )

})
