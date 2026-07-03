import { db, schema } from '@nuxthub/db'

export default defineTask({
  meta: {
    name: 'db:seed',
    description: 'Seed database with initial data'
  },
  async run() {
    console.log('Seeding database')

    const users = [
      {
        id: 'cd6df369-1b05-4cea-a6dd-f1f979626b18',
        name: 'John Doe',
        email: 'john@example.com',
        passwordHash: await hashPassword('Password123!'),
        avatar: 'https://i.pravatar.cc/150?img=1',
        createdAt: new Date()
      },
      {
        id: '9ab2c217-6677-4da2-a034-1383bd6a4181',
        name: 'Jane Doe',
        email: 'jane@example.com',
        passwordHash: await hashPassword('Password123!'),
        avatar: 'https://i.pravatar.cc/150?img=2',
        createdAt: new Date()
      }
    ]
    await db.insert(schema.users).values(users)

    return { result: 'Database seeded successful' }
  }
})
