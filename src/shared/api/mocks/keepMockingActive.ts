/** Воркер живёт без событий около 30 секунд, поэтому после паузы перехват считаем потерянным. */
const activityWindowMs = 10_000
const activationTimeoutMs = 1000

/**
 * Service worker MSW держит список активных клиентов в памяти. Браузер выгружает простаивающий воркер
 * (keepAlive-пинг MSW в скрытой вкладке тормозится throttling'ом до минуты и воркер не выживает),
 * после чего список пуст и все запросы уходят мимо моков: список аукционов получает пустой 404,
 * а детальная страница — index.html вместо JSON. Без повторной активации клиента моки не оживают
 * до перезагрузки страницы.
 */
const activateMocking = () =>
  new Promise<void>((resolve) => {
    const controller = navigator.serviceWorker?.controller

    if (!controller) {
      resolve()

      return
    }

    const abortController = new AbortController()

    const finish = () => {
      abortController.abort()
      resolve()
    }

    const timeoutId = window.setTimeout(finish, activationTimeoutMs)

    abortController.signal.addEventListener('abort', () => window.clearTimeout(timeoutId))

    navigator.serviceWorker.addEventListener(
      'message',
      (event: MessageEvent<{ type?: string } | null>) => {
        if (event.data?.type === 'MOCKING_ENABLED') {
          finish()
        }
      },
      { signal: abortController.signal },
    )

    // Без этого очередь сообщений от воркера может не доставить подтверждение активации.
    navigator.serviceWorker.startMessages()
    controller.postMessage('MOCK_ACTIVATE')
  })

let activation: Promise<void> | null = null
let lastActivityAt = 0

export const markMockingActive = () => {
  lastActivityAt = Date.now()
}

export const ensureMockingActive = () => {
  if (Date.now() - lastActivityAt < activityWindowMs) {
    markMockingActive()

    return Promise.resolve()
  }

  activation ??= activateMocking().then(() => {
    markMockingActive()
    activation = null
  })

  return activation
}
