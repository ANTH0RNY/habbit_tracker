export default defineNuxtRouteMiddleware(({ fullPath }) => {
  const { loggedIn } = useUserSession()
  if (!loggedIn.value) {
    return navigateTo({
      path: '/auth/login',
      query: {
        next: fullPath
      }
    })
  }
})
