import * as z from 'zod'
import type { NewKeyDate } from '~~/shared/types/db'
import { db, schema } from '@nuxthub/db'
import { dateStringSchema } from '~~/shared/utils/zod_schema'

const validationSchema = z.object({
  date: dateStringSchema,
  name: z.string().min(3, 'Name needs to be more than 3 characters')
})

export default defineAuthedEventHandler(async (event) => {
  const { date, name } = await readValidatedBody(event, validationSchema.parse)
  const user = event.context.user
  const newKeyDate: NewKeyDate = {
    name,
    date: date,
    created_by: user.id
  }
  const createdKeyDate = await db.insert(schema.keyDates).values(newKeyDate).returning()
  return createdKeyDate
})
