import { worker } from './browser'

let workerStarted = false

export const startMocks = async () => {
  if (workerStarted) {
    return
  }

  await worker.start({ onUnhandledRequest: 'warn' })
  workerStarted = true
}
