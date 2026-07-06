import { type NewHabitItem } from "~~/shared/types/db"
import { schema, db } from "@nuxthub/db"


export default defineAuthedEventHandler(async (event) => {
  const { name, notes, dataType, graphType, goalId } = await readValidatedBody(event, habitItemCreateSchema.parse)
  const user = event.context.user
  const newHabitItem: NewHabitItem = {
    name,
    notes,
    dataType,
    graphType,
    goalId,
    created_by: user.id
  }
  const createdHabitItem = await db.insert(schema.habitItems).values(newHabitItem).returning()
  return createdHabitItem
})
