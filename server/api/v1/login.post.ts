import { z } from 'zod'
import { db } from '@nuxthub/db'
import { eq } from 'drizzle-orm'
import { users } from '@nuxthub/db/schema'
import type { PublicUser } from '#shared/types/db'

const bodySchema = z.object({
  email: z.email(),
  password: z.string().min(8)
})

export default defineEventHandler(async (event) => {
  const { email, password } = await readValidatedBody(event, bodySchema.parse)
  const user = await db.query.users.findFirst({
    where: eq(users.email, email)
  })
  if (!user) {
    throw createError({
      status: 401,
      message: 'Bad credentials'
    })
  }
  if (!(await verifyPassword(user.passwordHash, password)))
    throw createError({
      status: 401,
      message: 'Bad Credentials'
    })
  const publicUser: PublicUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    createdAt: user.createdAt
  }
  await setUserSession(event, {
    user: publicUser
  },
    {
      maxAge: 60 * 60 * 24 * 1 // 1 day
    })
})
