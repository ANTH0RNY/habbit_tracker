import { db } from '@nuxthub/db'
import { habitItems } from '#server/db/schema/habitItem'
import { and, eq } from 'drizzle-orm'

export default defineAuthedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({
      status: 404,
      message: 'Not Found'
    })
  }
  const user = event.context.user
  return (await db.select().from(habitItems).where(
    and(
      eq(habitItems.id, id),
      eq(habitItems.created_by, user.id)
    )
  ))[0]
})
