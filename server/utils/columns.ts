import { timestamp, uuid } from 'drizzle-orm/pg-core'
import { users } from '#server/db/schema/user'

export const auditFields = {
  created_at: timestamp().defaultNow().notNull(),
  created_by: uuid().references(() => users.id).notNull()
}
