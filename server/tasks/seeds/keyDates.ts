import { db } from '@nuxthub/db'
import type { NewKeyDate } from '~~/shared/types/db'
import { keyDates } from '~~/server/db/schema/keyDates'

export default defineTask({
  meta: {
    name: 'db:seed',
    description: 'Seed database with initial key dates.'
  },
  async run() {
    console.log('Seeding key dates.')
    const newKeyDates: NewKeyDate[] = [
      {
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18',
        date: '2026-07-05',
        name: 'Dads birthday',
        done: false
      },
      {
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18',
        date: '2026-08-25',
        name: 'Meet up event',
        done: false
      },
      {
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18',
        date: '2026-07-17',
        name: 'Job interview',
        done: false
      },
      {
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18',
        date: '2026-06-22',
        name: 'Maandamano',
        done: false
      },

      /* Janes key dates */
      {
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181',
        date: '2026-07-02',
        name: 'Birthday 🥳🥳🥳',
        done: false
      },
      {
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181',
        date: '2026-07-12',
        name: 'Pitch Meeting',
        done: false
      },
      {
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181',
        date: '2026-07-15',
        name: 'Presentation',
        done: false
      },
      {
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181',
        date: '2026-07-27',
        name: 'Rest day 🥱🥱',
        done: false
      }
    ]
    await db.insert(keyDates).values(newKeyDates)
    return { result: 'Key dates seeded successfully' }
  }
})
