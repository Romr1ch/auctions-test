import { createRouter } from '@tanstack/react-router'

import { getRouterContext, routeTree } from '@/app'

export const router = createRouter({
  routeTree,
  context: getRouterContext(),
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
