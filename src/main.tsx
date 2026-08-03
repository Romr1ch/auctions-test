import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { shouldEnableMocks } from '@/shared/lib'

import { App } from './app'

async function bootstrap() {
  if (shouldEnableMocks()) {
    const { startMocks } = await import('@/shared/api/mocks/startMocks')

    await startMocks()
  }

  const root = document.getElementById('root')

  if (!root) {
    throw new Error('Root element not found.')
  }

  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void bootstrap()
