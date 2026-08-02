import { MutationCache, QueryCache } from '@tanstack/react-query'

import { HttpResponse, ProblemDetail, ValidationProblem } from '@/openapi/Api'
import { useToastStore } from '@/shared/lib'

import { errorResponseToMessage } from './errors'

type ApiErrorResponse = HttpResponse<unknown, ProblemDetail | ValidationProblem>

const isAbortError = (error: unknown) => {
  return error instanceof DOMException && error.name === 'AbortError'
}

const isCancelledListRequest = (error: unknown) => {
  if (isAbortError(error)) {
    return true
  }

  if (typeof error !== 'object' || error === null || !('error' in error)) {
    return false
  }

  return isAbortError((error as ApiErrorResponse).error)
}

export const showApiError = (response: ApiErrorResponse) => {
  const message = errorResponseToMessage(response.error)
  useToastStore.getState().push(message, 'error')
}

export const onQueryError: QueryCache['config']['onError'] = (error, { meta }) => {
  if (isCancelledListRequest(error)) {
    return
  }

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
