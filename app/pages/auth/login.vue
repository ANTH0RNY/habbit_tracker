<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '#ui/types'

const { fetch: refreshSession } = useUserSession()
const schema = z.object({
  email: z.email('Invalid email'),
  password: z
    .string('Password is required.')
    .min(8, 'Must be at least 8 characters')
})
type Schema = z.output<typeof schema>
const state = reactive<Partial<Schema>>({
  email: undefined,
  password: undefined
})
const show = ref(false)
const toast = useToast()

async function onSubmit(event: FormSubmitEvent<Schema>) {
  login(event.data)
}

const NAVIGATE_TO_PATH = '/'

function getSafeRedirect(next?: string) {
  if (!next) return NAVIGATE_TO_PATH

  // Must start with a single "/"
  if (!next.startsWith('/') || next.startsWith('//')) {
    return NAVIGATE_TO_PATH
  }

  return next
}

const route = useRoute()
const next = getSafeRedirect(route.query.next as string | undefined)

async function login(credentials: Schema) {
  try {
    // toast.add({
    //   title: "Logging you in..",
    //   color: "info",
    // });
    await $fetch('/api/v1/login', {
      method: 'POST',
      body: credentials
    })

    await refreshSession()
    toast.add({
      title: 'You have successfully logged in',
      color: 'success'
    })
    // console.log("more esteemed")
    await navigateTo(next)
  } catch (e) {
    toast.add({
      title: 'Failed to log you in',
      color: 'error'
    })
    console.error(e)
  }
}
// #F59E0B
</script>

t
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 grid-rows-1 h-screen w-screen">
    <div
      class="col-start-1 col-end-2 row-start-1 row-end-2 hidden md:grid grid-cols-1 grid-rows-1"
    >
      <img
        src="https://plus.unsplash.com/premium_photo-1673690911260-a0d46b420030?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        class="col-start-1 col-end-2 row-start-1 row-end-2 w-full h-full"
        alt="side image"
      >
      <div
        class="col-start-1 col-end-2 row-start-1 row-end-2 w-full h-full p-10 flex flex-col"
      >
        <div class="flex gap-2 items-center">
          <div class="size-10 aspect-square rounded-full overflow-hidden">
            <img
              src="/logo.svg"
              class="w-full h-full"
            >
          </div>

          <p class="unique-font text-white text-xl">
            Habbit Tracker
          </p>
        </div>

        <div class="mt-auto">
          <h1 class="text-4xl unique-font text-[#F59E0B]">
            Put numbers to your habits.
          </h1>
          <p class="text-white w-md inter-font">
            <span> Document your progress, </span>
            <span class=""> know your gains, </span>
            <span> correct failures. </span>
          </p>
        </div>

        <!-- <div class="w-full flex gap-2 mt-4">
          <div class="w-1/3 h-36 flex flex-col gap-2">
            <div class="w-full h-full border rounded-lg bg-black/80 overflow-hidden"></div>
            <p class="h-1 bg-white"></p>
          </div>

          <div class="w-1/3 h-36 flex flex-col gap-2">
            <div class="w-full h-full border rounded-lg"></div>
            <p class="h-1 bg-white"></p>
          </div>

          <div class="w-1/3 h-36 flex flex-col gap-2">
            <div class="w-full h-full border rounded-lg"></div>
            <p class="h-1 bg-white"></p>
          </div>
        </div> -->
      </div>
    </div>

    <div class="p-8 flex flex-col gap-6 h-full">
      <button class="ms-auto w-fit bg-black text-white px-6 py-2 rounded-full">
        Sign In
      </button>
      <div class="w-full my-auto flex flex-col gap-12">
        <div class="mx-auto">
          <h2 class="md:text-2xl text-lg font-semibold">
            Welcome Back To Habbit Tracker
          </h2>
          <p class="w-fit md:text-base text-sm mx-auto">
            LogIn to your account.
          </p>
        </div>
        <!-- <form></form> -->
        <UForm
          :schema="schema"
          :state="state"
          class="flex flex-col gap-10 xl:w-lg w-full border-red-500 mx-auto"
          @submit="onSubmit"
        >
          <UFormField
            label="Your Email"
            name="email"
            class="w-full"
          >
            <UInput
              v-model="state.email"
              class="w-full"
              type="email"
              placeholder="john.doe@gmail.com"
            />
          </UFormField>
          <UFormField
            label="Password"
            name="password"
            class="flex flex-col"
          >
            <UInput
              v-model="state.password"
              class="w-full"
              :type="show ? 'text' : 'password'"
              placeholder="Password"
              :ui="{ trailing: 'pe-1' }"
            >
              <template #trailing>
                <UButton
                  color="neutral"
                  variant="link"
                  size="sm"
                  :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                  :aria-label="show ? 'Hide password' : 'Show password'"
                  :aria-pressed="show"
                  aria-controls="password"
                  @click="
                    () => {
                      show = !show;
                    }
                  "
                />
              </template>
            </UInput>
            <p class="mt-1 ms-auto w-fit">
              Forgot Password?
            </p>
          </UFormField>
          <button
            class="bg-[#F59E0B] w-fit py-2 px-6 rounded font-semibold text-white"
          >
            Log In
          </button>
        </UForm>
      </div>
    </div>
  </div>
  <!-- <form @submit.prevent="login">
    <input
      type="email"
      v-model="credentials.email"
      placeholder="john@example.com"
    />
    <input
      type="password"
      v-model="credentials.password"
      placeholder="Password"
    />
    <button type="submit">Login</button>
  </form> -->
</template>

<style scoped>
.unique-font {
  font-family: "Bitcount Single", Roboto, sans-serif;
  font-weight: 900;
}
.inter-font {
  font-family: Inter, Roboto, sans-serif;
}
</style>
