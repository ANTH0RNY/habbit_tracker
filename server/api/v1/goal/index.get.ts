import { db } from '@nuxthub/db'
import { goals } from '#server/db/schema/goal'
import { eq } from 'drizzle-orm'

export default defineAuthedEventHandler(async (event) => {
  const user = event.context.user
  return await db.select().from(goals).where(
    eq(goals.created_by, user.id)
  )
})
