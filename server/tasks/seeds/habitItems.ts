import { db, schema } from '@nuxthub/db'
import type { NewHabitItem } from '~~/shared/types/db'
import { HabitDataType, HabitGraphType, HabitStatus } from '#shared/types/enums'

export default defineTask({
  meta: {
    name: 'db:seed',
    description: 'Seed database with initial habit item data'
  },
  async run() {
    console.log('Seeding habit items')
    const habitItems: NewHabitItem[] = [
      // Goal: "Getting into shape" -> 9f0b3a7d-27e5-4427-9692-a321f88e6923 (4 items)
      {
        name: 'Exercise',
        notes: 'Did at least 20 minutes of physical activity',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '9f0b3a7d-27e5-4427-9692-a321f88e6923',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Steps',
        notes: 'Number of steps walked today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '9f0b3a7d-27e5-4427-9692-a321f88e6923',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Workout duration',
        notes: 'Minutes spent working out',
        dataType: HabitDataType.Duration,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: '9f0b3a7d-27e5-4427-9692-a321f88e6923',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Stretched',
        notes: 'Did a stretching or mobility routine',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '9f0b3a7d-27e5-4427-9692-a321f88e6923',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },

      // Goal: "Reading technical book" -> a98c07e5-f638-4ddd-bc83-86eec461f209 (2 items)
      {
        name: 'Read a chapter',
        notes: 'Read at least one chapter today',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: 'a98c07e5-f638-4ddd-bc83-86eec461f209',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Pages read',
        notes: 'Number of pages read today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: 'a98c07e5-f638-4ddd-bc83-86eec461f209',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },

      // Goal: "Leaving my house" -> 511f55d2-0663-48e3-8353-aa7ce9c92dfb (6 items)
      {
        name: 'Left the house',
        notes: 'Stepped outside for a non-essential reason',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Time outside',
        notes: 'Minutes spent outside the house',
        dataType: HabitDataType.Duration,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Ran an errand',
        notes: 'Completed an errand outside the house',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Went for a walk',
        notes: 'Took a walk outside',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Places visited',
        notes: 'Number of distinct places visited today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Sat outside',
        notes: 'Spent time outdoors, even just in the yard/balcony',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '511f55d2-0663-48e3-8353-aa7ce9c92dfb',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },

      // Goal: "Watch old animes" -> 5c62488a-e4a7-4757-bc1b-ce08dd196a11 (3 items)
      {
        name: 'Watched an episode',
        notes: 'Watched at least one episode today',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '5c62488a-e4a7-4757-bc1b-ce08dd196a11',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Episodes watched',
        notes: 'Number of episodes watched today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: '5c62488a-e4a7-4757-bc1b-ce08dd196a11',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },
      {
        name: 'Watch time',
        notes: 'Minutes spent watching anime today',
        dataType: HabitDataType.Duration,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: '5c62488a-e4a7-4757-bc1b-ce08dd196a11',
        created_by: 'cd6df369-1b05-4cea-a6dd-f1f979626b18'
      },

      // Goal: "Loose 10kg" -> 3943620b-0485-4247-a300-63716c69591e (5 items)
      {
        name: 'Weight',
        notes: 'Track weight in kg',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: '3943620b-0485-4247-a300-63716c69591e',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Exercise',
        notes: 'Did at least 20 minutes of physical activity',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '3943620b-0485-4247-a300-63716c69591e',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Calories logged',
        notes: 'Number of calories logged today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: '3943620b-0485-4247-a300-63716c69591e',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'No snacking',
        notes: 'Avoided snacking between meals',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '3943620b-0485-4247-a300-63716c69591e',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Water intake',
        notes: 'Liters of water drunk today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '3943620b-0485-4247-a300-63716c69591e',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },

      // Goal: "Going out more" -> 57578842-a6ef-413b-94ca-67a2ea3dbd6d (2 items)
      {
        name: 'Went out socially',
        notes: 'Went somewhere outside of work/errands',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '57578842-a6ef-413b-94ca-67a2ea3dbd6d',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Outings this week',
        notes: 'Number of times went out this week',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: '57578842-a6ef-413b-94ca-67a2ea3dbd6d',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },

      // Goal: "Hanging out with friends" -> b8384288-5828-4fa2-a73c-db633a92daf2 (4 items)
      {
        name: 'Hung out with a friend',
        notes: 'Spent time with a friend in person or on a call',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: 'b8384288-5828-4fa2-a73c-db633a92daf2',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Time with friends',
        notes: 'Minutes spent hanging out with friends',
        dataType: HabitDataType.Duration,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: 'b8384288-5828-4fa2-a73c-db633a92daf2',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Friends seen',
        notes: 'Number of different friends seen today',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: 'b8384288-5828-4fa2-a73c-db633a92daf2',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Reached out first',
        notes: 'Initiated contact with a friend instead of waiting',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: 'b8384288-5828-4fa2-a73c-db633a92daf2',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },

      // Goal: "Finish backlog" -> ac679974-7be9-4496-9c19-1f09881af23f (3 items)
      {
        name: 'Played a backlog game',
        notes: 'Played at least one game from the backlog today',
        dataType: HabitDataType.Boolean,
        graphType: HabitGraphType.BarGraph,
        status: HabitStatus.Active,
        goalId: 'ac679974-7be9-4496-9c19-1f09881af23f',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Games completed',
        notes: 'Number of backlog games finished so far',
        dataType: HabitDataType.Number,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: 'ac679974-7be9-4496-9c19-1f09881af23f',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      },
      {
        name: 'Play time',
        notes: 'Minutes spent playing backlog games today',
        dataType: HabitDataType.Duration,
        graphType: HabitGraphType.LineGraph,
        status: HabitStatus.Active,
        goalId: 'ac679974-7be9-4496-9c19-1f09881af23f',
        created_by: '9ab2c217-6677-4da2-a034-1383bd6a4181'
      }
    ]
    await db.insert(schema.habitItems).values(habitItems)

    return { result: 'Habit items seeded successfully' }
  }
})
