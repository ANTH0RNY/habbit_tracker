<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import * as z from 'zod'

const { date, close } = defineProps<{
  date: Date
  close?: () => unknown
}>()

const toast = useToast()

const min = 0
const max = daysInMonth(date)

const schema = z.object({
  date: z
    .number()
    .min(min, 'Date is less than minimum date.')
    .max(max, 'Date is greater than maximum date.'),
  name: z.string().min(3, 'Name needs to be more than 3 characters.')
})

type Schema = z.output<typeof schema>

const state = reactive<Partial<Schema>>({})

async function onSubmit(event: FormSubmitEvent<Schema>) {
  try {
    const body = {
      name: event.data.name,
      date: formatDate(
        new Date(date.getFullYear(), date.getMonth(), event.data.date)
      )
    }
    console.table(body)
    const result = await $fetch('/api/v1/keyDate', {
      method: 'POST',
      body
    })
    console.log(result)
    toast.add({
      title: 'Successfully added a key date',
      color: 'success'
    })

    if (close) close()
  } catch (e) {
    console.error(e)
    toast.add({
      title: 'Failed to create key date.',
      color: 'error'
    })
  }
}
</script>

<template>
  <UForm
    :schema="schema"
    :state="state"
    class="flex flex-col gap-4"
    @submit="onSubmit"
  >
    <UFormField
      label="Day"
      name="date"
      class="w-full"
      help="e.g 1 for 1st of this month"
    >
      <UInput
        v-model="state.date"
        type="number"
        :min="min"
        :max="max"
        class="w-full"
      />
    </UFormField>
    <UFormField
      v-model="state.name"
      label="Name"
      name="name"
      class="w-full"
    >
      <UInput
        v-model="state.name"
        class="w-full"
      />
    </UFormField>
    <UButton
      type="submit"
      class="w-fit"
    >
      Submit
    </UButton>
  </UForm>
</template>
