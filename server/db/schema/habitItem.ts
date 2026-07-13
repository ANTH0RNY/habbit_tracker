import { pgTable, text, uuid, pgEnum, unique } from 'drizzle-orm/pg-core'
import { auditFields } from '~~/server/utils/columns'
import { goals } from '#server/db/schema/goal'
import { HabitDataType, HabitGraphType, HabitStatus } from '#shared/types/enums'

export const habitDataTypeEnum = pgEnum(
  'habit_data_type',
  Object.values(HabitDataType) as [HabitDataType, ...HabitDataType[]]
)

export const habitStatusEnum = pgEnum(
  'habit_status',
  Object.values(HabitStatus) as [HabitStatus, ...HabitStatus[]]
)

export const habitGraphTypeEnum = pgEnum(
  'habit_graph_type',
  Object.values(HabitGraphType) as [HabitGraphType, ...HabitGraphType[]]
)

export const habitItems = pgTable('habit_items', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text().notNull(),
  notes: text(),
  dataType: habitDataTypeEnum().notNull(),
  graphType: habitGraphTypeEnum(),
  status: habitStatusEnum().notNull().default(HabitStatus.Active),
  goalId: uuid().references(() => goals.id).notNull(),

  ...auditFields

}, table => [
  unique().on(table.name, table.goalId)
])
