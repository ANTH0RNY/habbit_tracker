import type { users, goals } from '@nuxthub/db/schema'

// For reading data
export type User = typeof users.$inferSelect
export type Goal = typeof goals.$inferSelect
// for creating data
export type NewUser = typeof users.$inferInsert
export type NewGoal = typeof goals.$inferInsert

export type PublicUser = Omit<User, 'passwordHash'>

export enum GoalStatus {
  Active = 'ACTIVE',
  Finished = 'FINISHED',
  Paused = 'PAUSED',
  Failed = 'FAILED'
}

export enum HabitDataType {
  Bool = 'BOOL',
  Duration = 'DURATION',
  Number = 'NUMBER'
}

export enum HabitStatus {
  Active = 'ACTIVE',
  Paused = 'PAUSED'
}

export enum HabitGraphType {
  PieChart = 'PIE_CHART',
  LineGraph = 'LINE_GRAPH'
}
