import { db } from '@nuxthub/db'
import { habitItems } from '#server/db/schema/habitItem'
import { eq, and, desc, asc } from 'drizzle-orm'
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
  const order = query.order as '' | 'desc' | 'asc' | undefined
  if (goal) conditions.push(eq(habitItems.goalId, goal))
  console.log(order)
  if (order === '' || order === 'asc') {
    return await db.select().from(habitItems).where(
      and(...conditions)
    ).orderBy(asc(habitItems.created_at))
  }

  if (order === 'desc') {
    return await db.select().from(habitItems).where(
      and(...conditions)
    ).orderBy(desc(habitItems.created_at))
  }

  return await db.select().from(habitItems).where(
    and(...conditions)
  )
})
