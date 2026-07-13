import { db } from '@nuxthub/db'
import { and, eq } from 'drizzle-orm'
import { habitItems } from '#server/db/schema/habitItem'

export default defineAuthedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing id parameter'
    })
  }

  const user = event.context.user

  const result = await db.delete(habitItems).where(
    and(
      eq(
        habitItems.created_by, user.id
      ),
      eq(
        habitItems.id, id
      )
    )
  )
  console.log(result)
  return { success: true }
})
