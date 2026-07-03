<script setup lang="ts">
import GoalForm from '~/components/goals/GoalForm.vue'

definePageMeta({
  middleware: ['authenticated']
})
</script>

<template>
  <div>
    <GoalForm />
  </div>
</template>
