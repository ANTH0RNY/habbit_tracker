import { relations } from 'drizzle-orm'
import { habitItems } from './habitItem'
import { goals } from './goal'
import { users } from './user'


export const usersRelations = relations(users, ({ many }) => ({
  habitItems: many(habitItems),
  goals: many(goals)
}))


export const habitItemsRelations = relations(habitItems, ({ one }) => ({
  goal: one(goals, { fields: [habitItems.goalId], references: [goals.id] }),
  user: one(users, { fields: [habitItems.created_by], references: [users.id] })
}))


export const goalsRelations = relations(goals, ({ many, one }) => ({
  habitItems: many(habitItems),
  user: one(users, { fields: [goals.created_by], references: [users.id] })
}))
