<script setup lang="ts">
definePageMeta({
  middleware: ["authenticated"],
  layout: "dashboard",
});
</script>

<template>
  <div>
    <h2>
      Hello from habits
    </h2>
  </div>
</template>
