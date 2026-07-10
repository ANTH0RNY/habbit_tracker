import type { H3Event, EventHandler, EventHandlerRequest } from 'h3'

export interface AuthedEvent extends H3Event {
  context: H3Event['context'] & {
    user: PublicUser
  }
}

export function defineAuthedEventHandler<T extends EventHandlerRequest, D>(
  handler: (event: AuthedEvent) => D
): EventHandler<T, D> {
  return defineEventHandler(async (event) => {
    const { user } = await requireUserSession(event)
    event.context.user = user
    return handler(event as AuthedEvent)
  }) as EventHandler<T, D>
}
