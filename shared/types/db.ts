// import type { users, goals, habitItems } from '@nuxthub/db/schema'
import type { goals } from '#server/db/schema/goal'
import type { users } from '#server/db/schema/user'
import type { habitItems } from '#server/db/schema/habitItem'

// For reading data
export type User = typeof users.$inferSelect
export type Goal = typeof goals.$inferSelect
export type HabitItem = typeof habitItems.$inferSelect
// for creating data
export type NewUser = typeof users.$inferInsert
export type NewGoal = typeof goals.$inferInsert
export type NewHabitItem = typeof habitItems.$inferInsert

export type PublicUser = Omit<User, 'passwordHash'>
