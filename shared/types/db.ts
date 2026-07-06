// import type { users, goals, habitItems } from '@nuxthub/db/schema'
import { goals } from "#server/db/schema/goal"
import { users } from "#server/db/schema/user"
import { habitItems } from "#server/db/schema/habitItem"

// For reading data
export type User = typeof users.$inferSelect
export type Goal = typeof goals.$inferSelect
export type HabitItem = typeof habitItems.$inferSelect
// for creating data
export type NewUser = typeof users.$inferInsert
export type NewGoal = typeof goals.$inferInsert
export type NewHabitItem = typeof habitItems.$inferInsert

export type PublicUser = Omit<User, 'passwordHash'>


