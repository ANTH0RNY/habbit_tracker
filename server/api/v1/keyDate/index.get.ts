import * as z from 'zod'
import { db } from '@nuxthub/db'
import { keyDates } from '#server/db/schema/keyDates'
import { asc, desc, eq, and, lt, gte } from 'drizzle-orm'
import { yearMonthSchema } from '~~/shared/utils/zod_schema'

const querySchema = z.object({
  order: z.enum(['asc', 'desc'], {
    error: () => ({ message: 'order must be \'asc\' or \'desc\'' })
  }).default('asc'),
  month: yearMonthSchema.optional()
})

export default defineAuthedEventHandler(async (event) => {
  const user = event.context.user
  const conditions = [
    eq(keyDates.created_by, user.id)
  ]
  const query = await getValidatedQuery(event, querySchema.parse)

  const month = query.month
  if (month) {
    const pad = (n: number) => String(n).padStart(2, '0')

    const startDate = `${month.year}-${pad(month.month)}-01`

    const nextMonth = month.month === 12 ? 1 : month.month + 1
    const nextYear = month.month === 12 ? month.year + 1 : month.year
    const endDate = `${nextYear}-${pad(nextMonth)}-01`

    conditions.push(
      gte(keyDates.date, startDate),
      lt(keyDates.date, endDate)
    )
  }

  if (query.order === 'desc') {
    return await db.select()
      .from(keyDates)
      .where(and(...conditions))
      .orderBy(desc(keyDates.created_at))
  }
  return await db.select()
    .from(keyDates)
    .where(and(...conditions))
    .orderBy(asc(keyDates.created_at))
})
