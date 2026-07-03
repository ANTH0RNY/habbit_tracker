<script setup lang="ts">
import GoalForm from '~/components/goals/GoalForm.vue'

definePageMeta({
  middleware: ['authenticated']
})

const route = useRoute()
const id = route.params.id as string

const { data: goal } = await useFetch(`/api/v1/goal/${id}`)

if (!goal.value) {
  throw createError({
    status: 404,
    message: 'Goal not found',
    fatal: true
  })
}

function formatDate(str: string): string {
  const arr = str.split('-')
  const val = [arr[0], '-', arr[1]].join('')
  return val
}

const parsedGoal = {
  id: goal.value.id,
  name: goal.value.name,
  description: goal.value.description ?? undefined,
  startMonth: formatDate(goal.value.startMonth),
  durationMonths: goal.value.durationMonths
}
</script>

<template>
  <div>
    <GoalForm :goal="parsedGoal" />
  </div>
</template>
