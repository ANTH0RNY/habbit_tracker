<script setup lang="ts">
import type { ToasterProps } from "@nuxt/ui";

useHead({
  meta: [{ name: "viewport", content: "width=device-width, initial-scale=1" }],
  link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
  htmlAttrs: {
    lang: "en",
  },
});

const title = "Habbit Tracker";

useSeoMeta({
  title,
  ogTitle: title,
});

const toaster: ToasterProps = { duration: 5000, position: "top-center" };
</script>

<template>
  <UApp :toaster="toaster">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
