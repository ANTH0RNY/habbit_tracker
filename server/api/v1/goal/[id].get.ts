import { db } from '@nuxthub/db'
import { goals } from '#server/db/schema/goal'
import { and, eq } from 'drizzle-orm'

export default defineAuthedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({
      status: 400,
      message: 'Bad request'
    })
  }
  const user = event.context.user
  return (await db.select().from(goals).where(
    and(
      eq(goals.id, id),
      eq(goals.created_by, user.id)
    )
  ).limit(1))[0]
})
