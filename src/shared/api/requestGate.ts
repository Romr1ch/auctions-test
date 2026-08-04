type RequestGate = () => Promise<void>

let gate: RequestGate | null = null

/** Позволяет мок-слою задержать запрос до готовности перехвата, не связывая api-клиент с моками. */
export const setRequestGate = (nextGate: RequestGate) => {
  gate = nextGate
}

export const awaitRequestGate = () => gate?.() ?? Promise.resolve()
