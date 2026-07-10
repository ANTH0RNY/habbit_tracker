<script setup lang="ts">
import type { FormSubmitEvent, SelectItem } from '@nuxt/ui'
import {
  habitItemCreateSchema,
  type HabitItemCreateSchema
} from '~~/shared/utils/zod_schema'

const { data: goals } = await useFetch('/api/v1/goal')

type UpdateHabitItem = Partial<HabitItemCreateSchema> & {
  id: string
}
const { habitItem } = defineProps<{
  habitItem?: UpdateHabitItem
}>()

const toast = useToast()

const state = reactive<Partial<HabitItemCreateSchema>>({
  ...habitItem
})

async function onSubmit(event: FormSubmitEvent<HabitItemCreateSchema>) {
  if (!habitItem) {
    try {
      await $fetch('/api/v1/habitItem', {
        method: 'POST',
        body: event.data
      })

      state.name = undefined
      state.dataType = undefined
      state.goalId = undefined
      state.graphType = undefined
      state.notes = undefined

      toast.add({
        title: 'Created habit successfully',
        color: 'success'
      })
    } catch (e) {
      console.error(e)
      toast.add({
        title: 'Failed to create habit',
        color: 'error'
      })
    }
  } else {
    try {
      console.table({
        id: habitItem.id,
        ...event.data
      })
      await $fetch('/api/v1/habitItem', {
        method: 'PATCH',
        body: {
          id: habitItem.id,
          ...event.data
        }
      })
      toast.add({
        title: 'Updated habit successfully',
        color: 'success'
      })
    } catch (e) {
      console.error(e)
      toast.add({
        title: 'Failed to update habit',
        color: 'error'
      })
    }
  }
}

// console.log(goals.value);

const dataTypes: SelectItem[] = (
  Object.values(HabitDataType) as [HabitDataType, ...HabitDataType[]]
).map(item => ({
  value: item,
  label: item.replaceAll('_', ' ').toLocaleLowerCase()
}))
const graphTypes: SelectItem[] = (
  Object.values(HabitGraphType) as [HabitGraphType, ...HabitGraphType[]]
).map(item => ({
  value: item,
  label: item.replaceAll('_', ' ').toLocaleLowerCase()
}))
const goalSelect = computed(() => {
  return (goals.value ?? []).map(item => ({
    value: item.id,
    label: item.name
  }))
})
</script>

<template>
  <!-- <div v-if="error">
    <p>Error has occurred</p>
  </div>

  <div
    v-if="!goals?.values"
    class="h-screen w-screen bg-success-50 flex items-center justify-center"
  >
    <div>
      <UIcon name="i-lucide-loader" class="size-12 text-primary animate-spin" />
      <p class="font-semibold">Loading...</p>
    </div>
  </div> -->

  <UForm
    class=""
    :schema="habitItemCreateSchema"
    :state="state"
    @submit.prevent="onSubmit"
  >
    <UCard class="lg:w-2xl md:w-lg m-auto">
      <template #header>
        <h2 class="font-semibold text-primary text-xl">
          Create a new habit
        </h2>
        <p class="text-sm text-muted">
          Create a new habit to help you achieve a new goal
        </p>
      </template>
      <div class="w-full flex flex-col gap-10">
        <div class="md:grid md:grid-cols-2 md:gap-2 flex flex-col gap-10">
          <UFormField
            label="Name"
            name="name"
          >
            <UInput
              v-model="state.name"
              class="w-full"
            />
          </UFormField>

          <UFormField
            name="goalId"
            label="Goal"
          >
            <USelect
              v-model="state.goalId"
              :items="goalSelect"
              class="w-full"
            />
          </UFormField>
        </div>
        <div class="md:grid md:grid-cols-2 md:gap-2 flex flex-col gap-10">
          <UFormField
            label="Data Type"
            name="dataType"
          >
            <USelect
              v-model="state.dataType"
              :items="dataTypes"
              class="w-full"
            />
          </UFormField>

          <UFormField
            label="Graph Type"
            name="graphType"
          >
            <USelect
              v-model="state.graphType"
              :items="graphTypes"
              name="graphType"
              class="w-full"
            />
          </UFormField>
        </div>

        <!-- </div> -->
        <UFormField
          label="Notes"
          name="notes"
        >
          <UTextarea
            v-model="state.notes"
            class="w-full"
          />
        </UFormField>
      </div>
      <template #footer>
        <UButton
          v-if="!habitItem"
          class="font-semibold!"
          type="submit"
        >
          Create
        </UButton>
        <UButton
          v-else
          class="font-semibold!"
          type="submit"
          variant="outline"
        >
          Edit
        </UButton>
      </template>
    </UCard>
  </UForm>
</template>
