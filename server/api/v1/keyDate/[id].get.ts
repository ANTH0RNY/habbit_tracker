import { db } from '@nuxthub/db'
import { keyDates } from '#server/db/schema/keyDates'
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
  return (await db.select().from(keyDates).where(and(
    eq(keyDates.id, id),
    eq(keyDates.created_by, user.id)
  )).limit(1))[0]
})
