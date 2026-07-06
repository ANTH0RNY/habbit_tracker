<script setup lang="ts">
definePageMeta({
  middleware: ["authenticated"],
});
import HabitForm from "~/components/habitItems/HabitForm.vue";
const route = useRoute();
const id = route.params.id as string;
const { data } = await useFetch(`/api/v1/habitItem/${id}`);
if (!data.value) {
  throw createError({
    status: 404,
    message: "Habit not found.",
    fatal: true,
  });
}

const item = {
  id: data.value.id,
  name: data.value.name,
  dataType: data.value.dataType,
  goalId: data.value.goalId ?? undefined,
  graphType: data.value.graphType ?? undefined,
  notes: data.value.notes ?? undefined,
};
</script>
<template>
  <div>
    <HabitForm :habit-item="item" />
  </div>
</template>
