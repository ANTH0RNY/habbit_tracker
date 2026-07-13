<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import {
  type GoalCreateSchema,
  goalCreateSchema
} from '#shared/utils/zod_schema'
import type { UpdateGoal } from '#shared/types/ui'
import { isoToMonthInput } from '~~/shared/utils/ui_functions'

const { goal, onSuccess, onError } = defineProps<{
  goal?: UpdateGoal
  onSuccess?: () => void
  onError?: () => void
}>()

const minMonth = new Date().toISOString().slice(0, 7)
const defaultState: Partial<GoalCreateSchema> = {
  name: goal?.name ?? undefined,
  startMonth: goal?.startMonth ? isoToMonthInput(goal.startMonth) : undefined,
  durationMonths: goal?.durationMonths ?? 1,
  description: goal?.description ?? undefined
}

const state = reactive<Partial<GoalCreateSchema>>(defaultState)

const toast = useToast()

async function onSubmit(event: FormSubmitEvent<GoalCreateSchema>) {
  if (!goal) {
    try {
      await $fetch('/api/v1/goal', {
        method: 'POST',
        body: event.data
      })
      state.name = undefined
      state.description = undefined
      state.durationMonths = 1
      state.startMonth = undefined
      toast.add({
        title: 'Created goal successfully',
        color: 'success'
      })
      if (onSuccess) onSuccess()
    } catch (e) {
      console.error(e)
      toast.add({
        title: 'Failed to create goal',
        color: 'error'
      })
      if (onError) onError()
    }
  } else {
    try {
      await $fetch('/api/v1/goal', {
        method: 'PATCH',
        body: {
          id: goal.id,
          ...event.data
        }
      })

      toast.add({
        title: 'Updated successfully',
        color: 'success'
      })
      if (onSuccess) onSuccess()
    } catch (e) {
      console.error(e)
      toast.add({
        title: 'Failed to update goal',
        color: 'error'
      })
      if (onError) onError()
    }
  }
}
</script>

<template>
  <UForm
    class="flex h-screen"
    :schema="goalCreateSchema"
    :state="state"
    @submit.prevent="onSubmit"
  >
    <UCard class="w-xl m-auto">
      <template #header>
        <h2 class="font-semibold text-primary text-lg">
          Start a new goal
        </h2>
        <p />
      </template>
      <div class="w-full flex flex-col gap-6">
        <UFormField
          label="Name"
          name="name"
        >
          <UInput
            v-model="state.name"
            class="w-full"
          />
        </UFormField>
        <div class="grid grid-cols-2 gap-4 w-full">
          <UFormField
            label="Starting Month"
            name="startMonth"
          >
            <UInput
              v-model="state.startMonth"
              type="month"
              class="w-full"
              :min="minMonth"
            />
          </UFormField>
          <UFormField
            label="Number of months"
            name="durationMonths"
          >
            <UInput
              v-model.number="state.durationMonths"
              type="number"
              :default-value="1"
              class="w-full"
              min="1"
            />
          </UFormField>
        </div>
        <UFormField
          label="Description"
          name="description"
        >
          <UTextarea
            v-model="state.description"
            placeholder="Description"
            class="w-full"
          />
        </UFormField>
      </div>
      <template #footer>
        <UButton
          v-if="!goal"
          class="font-semibold!"
          type="submit"
        >
          Create
        </UButton>
        <UButton
          v-else
          class="bg-secondary font-semibold!"
          type="submit"
        >
          Edit
        </UButton>
      </template>
    </UCard>
  </UForm>
</template>
