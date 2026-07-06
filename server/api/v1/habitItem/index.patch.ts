import * as z from 'zod'
import { db } from '@nuxthub/db'
import { eq, and } from 'drizzle-orm'
import { habitItems } from '#server/db/schema/habitItem'

const validationSchema = z.object({
  id: z.uuid(),
  name: z.string().optional(),
  notes: z.string().optional(),
  dataType: z.enum(Object.values(HabitDataType) as [HabitDataType, ...HabitDataType[]]).optional(),
  graphType: z.enum(Object.values(HabitGraphType) as [HabitGraphType, ...HabitGraphType[]]).optional(),
  status: z.enum(Object.values(HabitStatus) as [HabitStatus, ...HabitStatus[]]).optional(),
})

export default defineAuthedEventHandler(async (event) => {
  const { id, name, notes, dataType, graphType, status } = await readValidatedBody(event, validationSchema.parse);
  const user = event.context.user

  const existingHabitItem = (await db.select().from(habitItems).where(
    and(
      eq(habitItems.id, id),
      eq(habitItems.created_by, user.id)
    )
  ).limit(1))[0]
  if (!existingHabitItem) {
    throw createError({
      status: 400,
      message: "Bad request"
    })
  }
  const result = await db.update(habitItems).set({
    name: name ?? existingHabitItem.name,
    notes: notes ?? existingHabitItem.notes,
    dataType: dataType ?? existingHabitItem.dataType,
    graphType: graphType ?? existingHabitItem.graphType,
    status: status ?? existingHabitItem.status,
  }).where(eq(habitItems.id, id)).returning()
  return result[0]
})
