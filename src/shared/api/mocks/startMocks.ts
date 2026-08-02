import { worker } from './browser'

export const startMocks = async () => {
  await worker.start({ onUnhandledRequest: 'warn' })
}

if (import.meta.env.DEV && typeof window !== 'undefined') {
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      void startMocks()
    }
  })
}
