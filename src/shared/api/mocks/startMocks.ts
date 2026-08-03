import { shouldEnableMocks } from '@/shared/lib'

import { worker } from './browser'

export const startMocks = async () => {
  await worker.start({
    onUnhandledRequest: 'warn',
    serviceWorker: {
      url: '/mockServiceWorker.js',
    },
  })
}

if (typeof window !== 'undefined' && shouldEnableMocks()) {
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      void startMocks()
    }
  })
}
