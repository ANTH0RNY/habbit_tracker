import { db } from '@nuxthub/db'
import { and, eq } from 'drizzle-orm'
import * as z from 'zod'
import { keyDates } from '#server/db/schema/keyDates'
import { dateStringSchema } from '~~/shared/utils/zod_schema'

const validationSchema = z.object({
  id: z.uuid(),
  date: dateStringSchema.optional(),
  name: z.string().optional(),
  done: z.boolean().optional()
})

export default defineAuthedEventHandler(async (event) => {
  const { id, date, name, done } = await readValidatedBody(event, validationSchema.parse)
  const user = event.context.user

  const keyDate = (await db.select().from(keyDates).where(
    and(
      eq(keyDates.created_by, user.id),
      eq(keyDates.id, id)
    )
  ))[0]
  if (!keyDate) {
    throw createError({
      status: 404,
      message: 'key date not found'
    })
  }

  const result = await db.update(keyDates).set({
    name: name ?? keyDate.name,
    date: date ?? keyDate.date,
    done: done ?? keyDate.done
  }).where(eq(keyDates.id, id)).returning()

  return result
})
