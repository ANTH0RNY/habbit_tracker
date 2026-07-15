<script setup lang="ts">
import { dateToYearMonth, formatDate4 } from '~~/shared/utils/ui_functions'

definePageMeta({
  middleware: 'authenticated',
  layout: 'dashboard'
})

const DATE = new Date()
const toast = useToast()

const { data: habits } = useFetch('/api/v1/habits')
const { data: keyDates, refresh: refreshKeyDate } = useFetch(
  `/api/v1/keyDate?month=${dateToYearMonth(DATE)}`
)
// console.log(keyDates.value)

const nDays = daysInMonth(DATE)
const nHabit = computed(() => (habits.value ?? []).length)

async function handleDelete(id: string) {
  try {
    await $fetch(`/api/v1/keyDate/${id}`, {
      method: 'DELETE'
    })
    refreshKeyDate()
    toast.add({
      title: 'Successfully deleted item',
      color: 'success'
    })
  } catch (e) {
    console.log(e)
    toast.add({
      title: 'Failed to delete key date',
      color: 'error'
    })
  }
}

async function handleCheckbox(value: boolean | 'indeterminate', id: string) {
  if (value === 'indeterminate') return
  try {
    await $fetch('/api/v1/keyDate', {
      method: 'PATCH',
      body: {
        id,
        done: value
      }
    })
    refreshKeyDate()
    toast.add({
      title: 'Successfully updated key date',
      color: 'success'
    })
  } catch (e) {
    console.error(e)
    toast.add({
      title: 'Failed to update key date',
      color: 'error'
    })
  }
}

function getBaseStyles() {
  return {
    gridTemplateRows: `auto repeat(${nDays}, auto)`,
    gridTemplateColumns: `repeat(${nHabit.value * 2}, minmax(0, 1fr))`
  }
}

function getNumberStyle(idx: number) {
  return {
    gridRowStart: idx + 1,
    gridRowEnd: idx + 2
  }
}

function getTableInputStyle(idx: number) {
  return {
    gridColumnStart: 2,
    gridColumnEnd: nHabit.value + 1,
    gridRowStart: idx + 1,
    gridRowEnd: idx + 2
  }
}
function getHabitInputStyle(dayIdx: number, habitIdx: number) {
  return {
    gridColumnStart: nHabit.value + habitIdx + 1,
    gridColumnEnd: nHabit.value + habitIdx + 2,
    gridRowStart: dayIdx + 1,
    gridRowEnd: dayIdx + 2
  }
}
function getHabitLabelStyle(idx: number) {
  return {
    gridColumnStart: nHabit.value + idx + 1,
    gridColumnEnd: nHabit.value + idx + 2,
    gridRowStart: 1,
    gridRowEnd: 2
  }
}

const openCreateKeyDateModal = ref(false)
const sortedKeyDates = computed(() =>
  (keyDates.value ?? []).sort((a, b) => a.date.localeCompare(b.date))
)
</script>

<template>
  <div class="flex flex-col p-4 gap-4">
    <UCard>
      <!-- Head Section -->
      <div class="grid grid-cols-3">
        <div class="col-start-1 col-end-2 flex">
          <h1 class="unique-font text-4xl text-primary">
            {{ formatDate4(DATE) }}
          </h1>
        </div>
        <div class="col-start-2 col-end-4 flex flex-col gap-1">
          <div class="flex gap-2">
            <h2 class="text-xl font-bold">
              Key Dates
            </h2>
            <UModal
              v-model:open="openCreateKeyDateModal"
              :title="`Create key date for ${formatDate4(DATE)}.`"
            >
              <UTooltip text="Add Key Dates">
                <UButton
                  icon="i-lucide-plus"
                  size="sm"
                  color="primary"
                  variant="ghost"
                  class="w-fit h-fit"
                />
              </UTooltip>
              <template #body>
                <CreateKeyDate
                  :date="DATE"
                  :close="
                    () => {
                      openCreateKeyDateModal = false;
                      refreshKeyDate();
                    }
                  "
                />
              </template>
            </UModal>
          </div>
          <div class="grid grid-rows-3 grid-flow-col auto-cols-max gap-y-2">
            <div
              v-for="i in sortedKeyDates"
              :key="i.id"
              class="grid grid-cols-[auto_auto_1fr_auto] gap-2 items-center pr-3 py-1"
            >
              <UCheckbox
                :default-value="i.done"
                @update:model-value="(e) => handleCheckbox(e, i.id)"
              />
              <UButton
                :color="`${new Date(i.date).getDate() < DATE.getDate() ? 'error' : 'success'}`"
                variant="soft"
                class=""
              >
                {{
                  new Intl.DateTimeFormat("en-GB", {
                    day: "2-digit"
                  }).format(new Date(i.date))
                }}
              </UButton>
              <p class="text-sm">
                {{ i.name }}
              </p>
              <UButton
                icon="i-lucide-trash-2"
                size="sm"
                color="error"
                variant="ghost"
                @click="() => handleDelete(i.id)"
              />
            </div>
          </div>
        </div>
      </div>
    </UCard>

    <UCard>
      <div
        class="grid w-full"
        :style="getBaseStyles()"
      >
        <p
          v-for="i in nDays"
          :key="i"
          class="col-start-1 col-end-2 border-l border-y border-muted flex items-center justify-center unique-font text-2xl text-primary"
          :style="getNumberStyle(i)"
        >
          <span>
            {{ i }}
          </span>
        </p>
        <div
          v-for="i in nDays"
          :key="i"
          class="border-y border-r border-muted py-2 px-2"
          :style="getTableInputStyle(i)"
        >
          <TableInputs />
        </div>
        <template
          v-for="i in nDays"
          :key="i"
        >
          <template
            v-for="(item, idx) in habits"
            :key="item.id"
          >
            <div
              :style="getHabitInputStyle(i, idx)"
              class="flex item-center justify-center h-full w-full px-1 border-y border-r border-muted"
            >
              <UCheckbox
                v-if="item.dataType === HabitDataType.Boolean"
                class="h-fit w-fit m-auto"
              />
              <UInput
                v-else-if="item.dataType === HabitDataType.Number"
                type="number"
                class="text-sm"
              />
              <UInput
                v-else-if="item.dataType === HabitDataType.Duration"
                class="text-sm"
              />
            </div>
          </template>
        </template>
        <p
          v-for="(i, idx) in habits"
          :key="i.id"
          :style="getHabitLabelStyle(idx)"
          :class="`flex items-center text-center whitespace-nowrap text-sm [writing-mode:vertical-rl] rotate-180 p-0 pt-1 text-secondary-900`"
        >
          <span>
            {{ i.name }}
          </span>
        </p>
      </div>
    </UCard>
  </div>
</template>

<style scoped>
.unique-font {
  font-family: "Bitcount Single", Roboto, sans-serif;
}
</style>
