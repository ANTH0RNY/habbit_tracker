<script setup lang="ts">
import HabitForm from '~/components/habitItems/HabitForm.vue'

definePageMeta({
  middleware: 'authenticated'
})
</script>

<template>
  <div class="w-screen h-screen flex items-center justify-center">
    <HabitForm />
  </div>
</template>
