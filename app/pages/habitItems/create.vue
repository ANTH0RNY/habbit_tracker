<script setup lang="ts">
definePageMeta({
  middleware: "authenticated",
});
import HabitForm from "~/components/habitItems/HabitForm.vue";
</script>
<template>
  <div class="w-screen h-screen flex items-center justify-center">
    <HabitForm />
  </div>
</template>
