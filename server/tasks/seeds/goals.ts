import { db, schema } from '@nuxthub/db'
import type { NewGoal } from '~~/shared/types/db'

export default defineTask({
  meta: {
    name: 'db:seed',
    description: 'Seed database with initial user data'
  },
  async run() {
    console.log('Seeding goals')
    const goals: NewGoal[] = [
      {
        id: '9f0b3a7d-27e5-4427-9692-a321f88e6923',
        name: 'Getting into shape',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-08',
        durationMonths: 1,
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        id: 'a98c07e5-f638-4ddd-bc83-86eec461f209',
        name: 'Reading technical book',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-01',
        durationMonths: 3,
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        id: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        name: 'Leaving my house',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-05',
        durationMonths: 2,
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        id: '5c62488a-e4a7-4757-bc1b-ce08dd196a11',
        name: 'Watch old animes',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-2',
        durationMonths: 1,
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      // Jane's Goals
      {
        id: '3943620b-0485-4247-a300-63716c69591e',
        name: 'Loose 10kg',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-08',
        durationMonths: 4,
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        id: '57578842-a6ef-413b-94ca-67a2ea3dbd6d',
        name: 'Going out more',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-01',
        durationMonths: 1,
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        id: 'b8384288-5828-4fa2-a73c-db633a92daf2',
        name: 'Hanging out with friends',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-05',
        durationMonths: 6,
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        id: 'ac679974-7be9-4496-9c19-1f09881af23f',
        name: 'Finish backlog',
        description: '',
        status: GoalStatus.Active,
        startMonth: '2026-07-2',
        durationMonths: 1,
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      }
    ]
    await db.insert(schema.goals).values(goals)

    return { result: 'Goals seeded successfully' }
  }
})
