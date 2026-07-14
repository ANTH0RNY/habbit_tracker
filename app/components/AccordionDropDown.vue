<script setup lang="ts">
/**
 * Accordion-style dropdown wrapper.
 *
 * Unlike a popover, the body is never removed from the DOM and never
 * floats above other content — it's a normal flow element whose height
 * animates between 0 and its natural content height (via the CSS grid
 * `grid-template-rows: 0fr -> 1fr` trick), so surrounding content is
 * pushed down/up smoothly, same as UAccordion.
 *
 * <Dropdown>
 *   <template #default="{ open, toggle }">
 *     <UButton :label="open ? 'Close' : 'Open'" @click="toggle" />
 *   </template>
 *
 *   <template #body>
 *     <div class="p-4 space-y-2">
 *       <UInput placeholder="Search..." />
 *     </div>
 *   </template>
 * </Dropdown>
 */

interface Props {
  /** Extra classes applied to the inner body wrapper */
  contentClass?: string
  /** Transition duration in ms */
  duration?: number
}

withDefaults(defineProps<Props>(), {
  contentClass: '',
  duration: 200
})

const isOpen = defineModel<boolean>('open', { default: false })

function toggle() {
  isOpen.value = !isOpen.value
}
function close() {
  isOpen.value = false
}
// function open() {
//   isOpen.value = true
// }
</script>

<template>
  <div>
    <div @click="toggle">
      <slot
        :open="isOpen"
        :close="close"
        :toggle="toggle"
      />
    </div>

    <div
      class="grid transition-[grid-template-rows] ease-in-out"
      :style="{
        gridTemplateRows: isOpen ? '1fr' : '0fr',
        transitionDuration: `${duration}ms`
      }"
    >
      <div class="overflow-hidden">
        <div :class="contentClass">
          <slot
            name="body"
            :open="isOpen"
            :close="close"
            :toggle="toggle"
          />
        </div>
      </div>
    </div>
  </div>
</template>
