export default defineAuthedEventHandler((event) => {
  return { user: event.context.user }
})
