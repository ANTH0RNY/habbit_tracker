<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";
import Accordion from "./Accordion.vue";

const items: DropdownMenuItem[] = [
  {
    label: "hello",
    slot: "hello" as const,
  },
];
</script>
<template>
  <div class="w-full flex flex-col gap-1">
    <div class="flex gap-2 w-full">
      <UFormField label="Memorable moments." class="w-full">
        <UInput class="w-full" />
      </UFormField>
      <UFormField label="Good things today." class="w-full">
        <UInput class="w-full" />
      </UFormField>
    </div>
    <Accordion class="">
      <template #default="{ open, close }">
        <div class="flex">
          <UButton
            :icon="open ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
            size="sm"
            color="neutral"
            variant="soft"
            class="ms-auto"
            @click="!open ? close() : undefined"
          />
        </div>
      </template>
      <template #body>
        <UFormField label="Summary"
        class="w-full"
        >
          <UTextarea class="w-full"/>
        </UFormField>
      </template>
    </Accordion>
  </div>
</template>
