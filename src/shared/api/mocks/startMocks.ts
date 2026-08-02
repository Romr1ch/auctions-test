import { setupWorker } from 'msw/browser'

import { handlers } from './handlers'

const worker = setupWorker(...handlers)

export const startMocks = async () => {
  await worker.start({ onUnhandledRequest: 'warn' })
}
