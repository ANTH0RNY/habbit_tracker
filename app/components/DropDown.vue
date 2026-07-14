<script setup lang="ts">
/**
 * Generic dropdown wrapper.
 *
 * <Dropdown>
 *   <template #default="{ open, close }">
 *     <UButton @click="open ? close() : undefined" :label="open ? 'Close' : 'Open'" />
 *   </template>
 *
 *   <template #body="{ close }">
 *     <div class="p-4 space-y-2">
 *       <UInput placeholder="Search..." />
 *       <UButton block @click="close">Apply</UButton>
 *     </div>
 *   </template>
 * </Dropdown>
 *
 * Trigger toggling is handled for you — just render your button in the
 * default slot, it gets wrapped in a click handler that opens/closes.
 * If you need manual control (e.g. closing after an async action),
 * both slots receive { open, close, toggle }.
 */

interface Props {
  /** Horizontal alignment of the body panel relative to the trigger */
  align?: 'left' | 'right'
  /** Extra classes applied to the body panel */
  contentClass?: string
  /** Close the dropdown when something inside the body is clicked */
  closeOnBodyClick?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  align: 'left',
  contentClass: '',
  closeOnBodyClick: false
})

const isOpen = defineModel<boolean>('open', { default: false })

const rootRef = ref<HTMLElement | null>(null)

function toggle() {
  isOpen.value = !isOpen.value
}
function close() {
  isOpen.value = false
}
// function open() {
//   isOpen.value = true
// }

function onBodyClick() {
  if (props.closeOnBodyClick) close()
}

function onClickOutside(e: MouseEvent) {
  if (!isOpen.value) return
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) close()
}
function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('click', onClickOutside, true)
  document.addEventListener('keydown', onEscape)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onClickOutside, true)
  document.removeEventListener('keydown', onEscape)
})
</script>

<template>
  <div
    ref="rootRef"
    class="relative inline-block"
  >
    <div @click="toggle">
      <slot
        :open="isOpen"
        :close="close"
        :toggle="toggle"
      />
    </div>

    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isOpen"
        class="absolute z-50 mt-2 min-w-48 rounded-lg border border-default bg-default shadow-lg"
        :class="[align === 'right' ? 'right-0' : 'left-0', contentClass]"
        @click="onBodyClick"
      >
        <slot
          name="body"
          :open="isOpen"
          :close="close"
          :toggle="toggle"
        />
      </div>
    </Transition>
  </div>
</template>
