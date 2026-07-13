import { db } from '@nuxthub/db'
import { goals } from '#server/db/schema/goal'
import { asc, desc, eq } from 'drizzle-orm'
import * as z from 'zod'

const querySchema = z.object({
  order: z.enum(['asc', 'desc'], {
    error: () => ({ message: 'order must be \'asc\' or \'desc\'' })
  }).default('asc')
})

export default defineAuthedEventHandler(async (event) => {
  const user = event.context.user
  const query = await getValidatedQuery(event, querySchema.parse)
  if (query.order === 'desc') {
    return await db.select().from(goals).where(
      eq(goals.created_by, user.id)
    ).orderBy(desc(goals.created_at))
  }
  return await db.select().from(goals).where(
    eq(goals.created_by, user.id)
  ).orderBy(asc(goals.created_at))
})
