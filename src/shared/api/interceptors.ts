import { MutationCache, QueryCache } from '@tanstack/react-query'

import { useToastStore } from '@/shared/lib'

import { errorResponseToMessage, getApiErrorBody, isCancelledError, unknownErrorMessage } from './errors'

export const showApiError = (error: unknown) => {
  const problem = getApiErrorBody(error)

  useToastStore.getState().push(problem ? errorResponseToMessage(problem) : unknownErrorMessage, 'error')
}

export const onQueryError: QueryCache['config']['onError'] = (error, { meta }) => {
  if (isCancelledError(error)) {
    return
  }

  if (typeof meta?.hideError === 'function' ? meta.hideError(error) : meta?.hideError) {
    return
  }

  showApiError(error)
}

export const onMutationError: MutationCache['config']['onError'] = (error, _variables, _context, { meta }) => {
  if (typeof meta?.hideError === 'function' ? meta.hideError(error) : meta?.hideError) {
    return
  }

  showApiError(error)
}
