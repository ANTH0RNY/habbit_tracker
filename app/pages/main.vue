<script setup lang="ts">
definePageMeta({
  middleware: "authenticated",
  layout: "dashboard",
});

import { formatDate4 } from "~~/shared/utils/ui_functions";

const DATE = new Date();

const { data: habits } = useFetch("/api/v1/habits");

type ImportantDates = {
  id: string;
  date: Date;
  name: string;
};

const importantDates: ImportantDates[] = [
  {
    id: "6a6f95d8-7b74-4bb0-90bb-92d9e4cf0c11",
    date: new Date("2026-07-04"),
    name: "Quarterly Safety Inspection",
  },
  {
    id: "cb4f08d9-9d95-4b39-b8f6-7dc16bb5e3e5",
    date: new Date("2026-07-10"),
    name: "Equipment Maintenance",
  },
  {
    id: "d4d86d68-23c5-45f3-a5c6-43d9f9db8d17",
    date: new Date("2026-07-16"),
    name: "Staff Compliance Training",
  },
  {
    id: "8f5c5d5d-1b8c-4b78-8c88-efc5b8f1db58",
    date: new Date("2026-07-22"),
    name: "Fire Drill",
  },
  {
    id: "fc2fd4c6-f30c-4bb4-8e31-c5d8b68d0df7",
    date: new Date("2026-07-29"),
    name: "Monthly Operations Review",
  },
];
// const countDaysInMonth = daysInMonth(DATE);
const nDays = daysInMonth(DATE);
const nHabit = computed(() => (habits.value ?? []).length);

function getBaseStyles() {
  return {
    gridTemplateRows: `auto repeat(${nDays}, auto)`,
    gridTemplateColumns: `repeat(${nHabit.value * 2}, minmax(0, 1fr))`,
  };
}

function getNumberStyle(idx: number) {
  return {
    gridRowStart: idx + 1,
    gridRowEnd: idx + 2,
  };
}

function getTableInputStyle(idx: number) {
  return {
    gridColumnStart: 2,
    gridColumnEnd: nHabit.value + 1,
    gridRowStart: idx + 1,
    gridRowEnd: idx + 2,
  };
}
function getHabitInputStyle(dayIdx: number, habitIdx: number) {
  return {
    gridColumnStart: nHabit.value + habitIdx + 1,
    gridColumnEnd: nHabit.value + habitIdx + 2,
    gridRowStart: dayIdx + 1,
    gridRowEnd: dayIdx + 2,
  };
}
function getHabitLabelStyle(idx: number) {
  return {
    gridColumnStart: nHabit.value + idx + 1,
    gridColumnEnd: nHabit.value + idx + 2,
    gridRowStart: 1,
    gridRowEnd: 2,
  };
}
</script>
<template>
  <div class="flex flex-col p-4 gap-4">
    <UCard>
      <!-- Head Section -->
      <div class="grid grid-cols-3">
        <div class="col-start-1 col-end-2 flex">
          <h1 class="unique-font text-4xl text-secondary">
            {{ formatDate4(DATE) }}
          </h1>
        </div>
        <div class="col-start-2 col-end-4 flex flex-col gap-1">
          <h2 class="text-xl font-bold">Key Dates</h2>
          <div class="grid grid-rows-3 grid-flow-col auto-cols-max gap-y-2">
            <div
              v-for="i in importantDates"
              :key="i.id"
              class="flex gap-2 items-center pr-3 py-1"
            >
              <UCheckbox />
              <UButton
                :color="`${i.date.getDate() < DATE.getDate() ? 'error' : 'success'}`"
                variant="soft"
                class=""
              >
                {{
                  new Intl.DateTimeFormat("en-GB", {
                    day: "2-digit",
                  }).format(i.date)
                }}
              </UButton>
              <p class="text-sm">
                {{ i.name }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </UCard>

    <UCard>
      <div class="grid w-full" :style="getBaseStyles()">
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
          class="border-y border-r border-muted py-2 px-2"
          v-for="i in nDays"
          :key="i"
          :style="getTableInputStyle(i)"
        >
          <TableInputs />
        </div>
        <template v-for="i in nDays" :key="i">
          <template v-for="(item, idx) in habits" :key="item.id">
            <div
              :style="getHabitInputStyle(i, idx)"
              class="flex item-center justify-center h-full w-full px-1 border-y border-r border-muted"
            >
              <UCheckbox
                v-if="item.dataType === HabitDataType.Boolean"
                class="h-fit w-fit m-auto"
              />
              <UInput
                type="number"
                v-else-if="item.dataType === HabitDataType.Number"
              />
              <UInput v-else-if="item.dataType === HabitDataType.Duration" />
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

    <!-- <div class="flex flex-col gap-4 bg-white p-4 rounded">
      <div class="grid grid-cols-2">
        <div class="col-start-1 col-end-2"></div>
        <div class="col-start-2 col-end-3 h-fit w-fit border">
          <div class="rotate-270 h-fit w-fit border">
            <p v-for="i in habits" :key="i.id" class="text-sm h-fit">
              {{ i.name }}
            </p>
          </div>
        </div>
      </div>
      <div
        v-for="i in countDaysInMonth"
        class="shadow-sm grid grid-cols-2 w-full rounded-none p-2 border border-muted"
      >
        <div class="col-start-1 col-end-2 w-full flex gap-2">
          <p class="p-2 text-xl flex items-center text-primary">
            {{ i }}
          </p>
          <div class="w-full">
            <TableInputs />
          </div>
        </div>

        <div class="col-start-2 col-end-3"></div>
      </div>
    </div> -->
  </div>
</template>

<style scoped>
.unique-font {
  font-family: "Bitcount Single", Roboto, sans-serif;
}
</style>
