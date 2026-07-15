import { pgTable, uuid, text, boolean, date } from 'drizzle-orm/pg-core'
import { auditFields } from '#server/utils/columns'

export const keyDates = pgTable('keyDates', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text().notNull(),
  done: boolean().default(false).notNull(),
  date: date('date', { mode: 'string' }).notNull(),
  ...auditFields
})
