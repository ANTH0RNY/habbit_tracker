import { pgTable, text, uuid, date, integer, pgEnum, unique } from 'drizzle-orm/pg-core'
import { auditFields } from '~~/server/utils/columns'
import { GoalStatus } from '#shared/types/enums'

export const goalStatusEnum = pgEnum(
  'goal_status',
  Object.values(GoalStatus) as [GoalStatus, ...GoalStatus[]]
)

export const goals = pgTable('goals', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text().notNull(),
  description: text(),
  notes: text(),
  status: goalStatusEnum('status').notNull().default(GoalStatus.Active),
  startMonth: date('start_month', { mode: 'string' }).notNull(),
  durationMonths: integer().notNull(),
  ...auditFields
}, table => [
  unique().on(table.name, table.created_by)
])
