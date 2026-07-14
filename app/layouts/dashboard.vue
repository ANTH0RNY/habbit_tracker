<script setup lang="ts">
import { formatDate2 } from '~~/shared/utils/ui_functions'
import MyLogo from '~/assets/my-icons/logo-WB.svg'
import type { DropdownMenuItem } from '@nuxt/ui'

const { clear: clearSession } = useUserSession()

async function logout() {
  await clearSession()
  await navigateTo('/auth/login')
}

const router = useRoute()

const user = useGetUser()

const publicUser = user.value as unknown as PublicUser
const avatar = publicUser.avatar as string
type NavItem = {
  url: string
  icon: string
  text?: string
}

const navItems: NavItem[] = [
  {
    url: '/main',
    icon: 'i-lucide-table-properties',
    text: 'Main'
  },
  {
    url: '/goals',
    icon: 'i-lucide-bookmark',
    text: 'Goals'
  },
  {
    url: '/habitItems',
    icon: 'i-lucide-crosshair',
    text: 'Habits'
  }
]

type VariantType = 'link' | 'solid' | 'outline' | 'soft' | 'subtle' | 'ghost'

const getVariant = (url: string): VariantType => {
  return router.path === url ? 'soft' : 'link'
}

const dropDownItems = ref<DropdownMenuItem[][]>([
  [
    {
      label: 'Log out',
      icon: 'i-lucide-log-out',
      color: 'error',
      onSelect: logout
    }
  ]
])
</script>

<template>
  <div class="flex flex-1 h-screen dark:bg-[#1d3849]">
    <div class="w-14 p-2 flex flex-col items-center gap-6">
      <div>
        <div
          class="size-10 bg-secondary aspect-square rounded-lg flex items-center p-2"
        >
          <img
            :src="MyLogo"
            class=""
          >
        </div>
      </div>
      <!-- <hr class="bg-muted w-full" /> -->
      <div class="flex flex-col gap-2">
        <template
          v-for="(item, idx) in navItems"
          :key="idx"
        >
          <UButton
            v-if="!item.text"
            :icon="item.icon"
            size="md"
            :variant="getVariant(item.url)"
            color="primary"
            :to="item.url"
          />
          <UTooltip
            v-else
            :text="item.text"
            :delay-duration="0"
            arrow
            :content="{
              align: 'center',
              side: 'right',
              sideOffset: 8
            }"
          >
            <UButton
              :icon="item.icon"
              size="md"
              :variant="getVariant(item.url)"
              color="secondary"
              :to="item.url"
            />
          </UTooltip>
        </template>
      </div>
    </div>

    <div class="flex-1 flex flex-col h-full">
      <div class="py-0.5 shrink-0 flex gap-3 items-center px-4">
        <div class="ms-auto" />
        <UButton
          trailing-icon="i-lucide-calendar"
          variant="soft"
          color="neutral"
        >
          {{ formatDate2(new Date()) }}
        </UButton>
        <UChip
          text="2"
          size="3xl"
          color="error"
        >
          <UButton
            icon="i-lucide-bell"
            size="md"
            variant="soft"
            class="ms-2"
            color="neutral"
          />
        </UChip>
        <UDropdownMenu :items="dropDownItems">
          <UButton
            variant="ghost"
            class="ms-6"
          >
            <UAvatar
              :src="avatar"
              class=""
              size="lg"
            />
          </UButton>
        </UDropdownMenu>
      </div>

      <div
        class="overflow-y-scroll flex-1 me-4 mb-4 rounded-xl overflow-hidden border border-muted light:bg-[#f9f8f4] dark:bg-neutral-900 flex-col"
      >
        <NuxtLoadingIndicator />
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.unique-font {
  font-family: "Bitcount Single", Roboto, sans-serif;
}
</style>
