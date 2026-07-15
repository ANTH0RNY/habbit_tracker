import { keyDates } from '#server/db/schema/keyDates'
import { db } from '@nuxthub/db'
import { and, eq } from 'drizzle-orm'

export default defineAuthedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing id parameter'
    })
  }

  const user = event.context.user

  const result = await db.delete(keyDates).where(
    and(
      eq(
        keyDates.created_by, user.id
      ),
      eq(
        keyDates.id, id
      )
    )
  )
  console.log(result)
  return { success: true }
})
