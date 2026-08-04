import { setRequestGate } from '@/shared/api'
import { shouldEnableMocks } from '@/shared/lib'

import { worker } from './browser'
import { ensureMockingActive, markMockingActive } from './keepMockingActive'

export const startMocks = async () => {
  await worker.start({
    onUnhandledRequest: 'warn',
    serviceWorker: {
      url: '/mockServiceWorker.js',
    },
  })

  markMockingActive()
  setRequestGate(ensureMockingActive)
}

if (typeof window !== 'undefined' && shouldEnableMocks()) {
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      void startMocks()
    }
  })
}
