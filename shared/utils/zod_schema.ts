import * as z from 'zod'

export const goalCreateSchema = z.object({
  name: z.string('Goal should have a name.').min(1),
  startMonth: z
    .string('Required')
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Invalid month format')
    .refine(
      (val) => {
        const [year, month] = val.split('-').map(Number)
        const now = new Date()

        if (!year || !month) {
          console.error('Month or Year could not be obtained.')
          return false
        }

        return (
          year > now.getFullYear()
          || (year === now.getFullYear() && month >= now.getMonth() + 1)
        )
      },
      { message: 'Start month must be this month or later' }
    )
    .transform(val => `${val}-01`), // "2026-08" -> "2026-08-01"
  durationMonths: z
    .number('This is required')
    .int()
    .positive()
    .min(1, { message: 'Your goal needs at least a month' }),
  description: z.string().optional()
})

export const habitItemCreateSchema = z.object({
  name: z.string('Name is required').min(1),
  notes: z.string().optional(),
  dataType: z.enum(Object.values(HabitDataType) as [HabitDataType, ...HabitDataType[]], 'Invalid input'),
  graphType: z.enum(Object.values(HabitGraphType) as [HabitGraphType, ...HabitGraphType[]], 'Invalid input').optional(),
  goalId: z.uuid()
})

export type GoalCreateSchema = z.output<typeof goalCreateSchema>
export type HabitItemCreateSchema = z.output<typeof habitItemCreateSchema>

export const yearMonthSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Must be in yyyy-mm format')
  .refine((val) => {
    const [year, month] = val.split('-').map(Number)
    return year! >= 1000 && year! <= 9999 && month! >= 1 && month! <= 12
  }, 'Invalid year-month value')
  .transform((val) => {
    const [year, month] = val.split('-').map(Number)
    return { year, month, raw: val } as { year: number, month: number, raw: string }
  })

export const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Must be in YYYY-MM-DD format')
  .refine((val) => {
    const [year, month, day] = val.split('-').map(Number)

    // Basic range checks
    if (month! < 1 || month! > 12) return false
    if (day! < 1 || day! > 31) return false

    // Construct the date and verify it round-trips exactly
    // (this catches things like Feb 30, Apr 31, etc.)
    const date = new Date(Date.UTC(year!, month! - 1, day!))
    return (
      date.getUTCFullYear() === year
      && date.getUTCMonth() === month! - 1
      && date.getUTCDate() === day
    )
  }, 'Must be a valid calendar date')
