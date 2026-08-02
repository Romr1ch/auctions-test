import { setupWorker } from 'msw/browser'

import { handlers } from './handlers'

export const worker = setupWorker(...handlers)

if (import.meta.hot) {
  import.meta.hot.accept(async () => {
    const { handlers: nextHandlers } = await import('./handlers')
    worker.resetHandlers(...nextHandlers)
  })
}
