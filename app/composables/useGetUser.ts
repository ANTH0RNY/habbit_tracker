export const useGetUser = () => {
  const { user } = useUserSession()
  if (!user || !user.value) {
    throw createError({
      status: 401,
      message: "UnAuthorized",
      fatal: true
    })
  }
  return user;
}
