// import type { users, goals, habitItems } from '@nuxthub/db/schema'
import type { goals } from '#server/db/schema/goal'
import type { users } from '#server/db/schema/user'
import type { habitItems } from '#server/db/schema/habitItem'
import type { keyDates } from '#server/db/schema/keyDates'

// For reading data
export type User = typeof users.$inferSelect
export type Goal = typeof goals.$inferSelect
export type HabitItem = typeof habitItems.$inferSelect
export type KeyDate = typeof keyDates.$inferSelect

// For creating data
export type NewUser = typeof users.$inferInsert
export type NewGoal = typeof goals.$inferInsert
export type NewHabitItem = typeof habitItems.$inferInsert
export type NewKeyDate = typeof keyDates.$inferInsert

export type PublicUser = Omit<User, 'passwordHash'>
