<script lang="ts" setup>
interface ButtonProps {
  text: string;
  handler: () => void;
}
const { buttonProps } = defineProps<{
  buttonProps?: ButtonProps;
  title?: string;
}>();

function clickHandler(_: MouseEvent) {
  if (buttonProps) buttonProps.handler();
}
// #f9f8f4
</script>

<template>
  <div class="bg-[] w-full flex flex-col gap-8 p-4">
    <div class="flex w-full items-center pb-2">
      <h1
        v-if="title"
        class="unique-font py-2 text-2xl font-semibold text-primary"
      >
        {{ title }}
      </h1>

      <UButton
        v-if="buttonProps"
        @click="clickHandler"
        class="ms-auto h-fit w-fit"
      >
        {{ buttonProps.text }}
      </UButton>
    </div>
    <slot name="cards"></slot>
    <slot name="table"> </slot>
  </div>
</template>

<style scoped>
.unique-font {
  font-family: "Bitcount Single", Roboto, sans-serif;
}
</style>
