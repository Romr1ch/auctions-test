import { Api } from '@/openapi/Api'

import { awaitRequestGate } from './requestGate'

const customFetch: typeof fetch = async (input, init) => {
  await awaitRequestGate()

  return fetch(input, init)
}

export const api = new Api({ baseUrl: '/api/v1', customFetch })
