export type UpdateHabitItem = Partial<HabitItemCreateSchema> & {
  id: string
}

export type UpdateGoal = Partial<GoalCreateSchema> & {
  id: string
}
