import { MutationCache, QueryCache } from '@tanstack/react-query'

import { HttpResponse, ProblemDetail, ValidationProblem } from '@/openapi/Api'

import { errorResponseToMessage } from './errors'

type ApiErrorResponse = HttpResponse<unknown, ProblemDetail | ValidationProblem>

export const showApiError = (response: ApiErrorResponse) => {
  console.error('API error:', response)

  const message = errorResponseToMessage(response.error)
  // Toast будет подключён на этапе UI; пока логируем в консоль
  console.error(message)
}

export const onQueryError: QueryCache['config']['onError'] = (error, { meta }) => {
  if (typeof meta?.hideError === 'function' ? meta.hideError(error) : meta?.hideError) {
    return
  }

  showApiError(error as unknown as ApiErrorResponse)
}

export const onMutationError: MutationCache['config']['onError'] = (error, _variables, _context, { meta }) => {
  if (typeof meta?.hideError === 'function' ? meta.hideError(error) : meta?.hideError) {
    return
  }

  showApiError(error as unknown as ApiErrorResponse)
}
