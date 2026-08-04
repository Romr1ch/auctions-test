import { HttpResponse, ProblemDetail, ValidationError, ValidationProblem } from '@/openapi/Api'

const MAX_QUERY_RETRIES = 1

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

export function isNotFoundError(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && (error as Response).status === 404
}

/** Отменённый запрос и отсутствующий ресурс повторять бессмысленно, остальное — одна попытка. */
export function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (isAbortError(error) || isNotFoundError(error)) {
    return false
  }

  return failureCount < MAX_QUERY_RETRIES
}

export function isValidationProblem(error: unknown): error is ValidationProblem {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as ValidationProblem).code === 'validation_failed' &&
    Array.isArray((error as ValidationProblem).errors)
  )
}

export function isProblemDetail(error: unknown): error is ProblemDetail {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'title' in error &&
    'message' in error &&
    !('errors' in error)
  )
}

export function validationProblemToFieldErrors(problem: ValidationProblem): Record<string, { message: string }> {
  return problem.errors.reduce<Record<string, { message: string }>>((acc, item: ValidationError) => {
    acc[item.field] = { message: item.message }

    return acc
  }, {})
}

export function errorResponseToMessage(error?: ProblemDetail | ValidationProblem | null): string {
  if (!error) {
    return 'Не удалось выполнить запрос'
  }

  if (isValidationProblem(error)) {
    return error.errors.map((item) => item.message).join('. ') || error.message
  }

  return error.message || error.title
}

export const getApiErrorBody = (error: unknown): ProblemDetail | ValidationProblem | null => {
  if (typeof error !== 'object' || error === null || !('error' in error)) {
    return null
  }

  const body = (error as HttpResponse<unknown, ProblemDetail | ValidationProblem>).error

  if (isValidationProblem(body) || isProblemDetail(body)) {
    return body
  }

  return null
}
