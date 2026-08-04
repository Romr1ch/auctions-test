import { HttpResponse, ProblemDetail, ValidationError, ValidationProblem } from '@/openapi/Api'

const MAX_QUERY_RETRIES = 1

/** Статус отменённого запроса: его возвращают моки, когда клиент уже оборвал соединение. */
const CANCELLED_STATUS = 499

export const malformedResponseProblem: ProblemDetail = {
  code: 'malformed_response',
  title: 'Некорректный ответ сервера',
  message: 'Сервер вернул неожиданный ответ. Обновите страницу и попробуйте снова.',
}

export const unknownErrorMessage = 'Не удалось выполнить запрос. Проверьте соединение и попробуйте снова.'

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

const getResponseStatus = (error: unknown): number | undefined => {
  if (typeof error !== 'object' || error === null || !('status' in error)) {
    return undefined
  }

  return (error as Response).status
}

export function isNotFoundError(error: unknown): boolean {
  return getResponseStatus(error) === 404
}

export function isCancelledError(error: unknown): boolean {
  if (isAbortError(error) || getResponseStatus(error) === CANCELLED_STATUS) {
    return true
  }

  if (typeof error !== 'object' || error === null || !('error' in error)) {
    return false
  }

  return isAbortError((error as HttpResponse<unknown, unknown>).error)
}

/** Отменённый запрос и отсутствующий ресурс повторять бессмысленно, остальное — одна попытка. */
export function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (isCancelledError(error) || isNotFoundError(error)) {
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
  if (isValidationProblem(error) || isProblemDetail(error)) {
    return error
  }

  if (typeof error !== 'object' || error === null || !('error' in error)) {
    return null
  }

  const body = (error as HttpResponse<unknown, ProblemDetail | ValidationProblem>).error

  if (isValidationProblem(body) || isProblemDetail(body)) {
    return body
  }

  return null
}

/**
 * Клиент из OpenAPI не различает «пустое тело» и «тело не распарсилось»: при статусе 2xx он в обоих
 * случаях отдаёт data: null. Без этой проверки экран получает пустые данные вместо состояния ошибки.
 */
export function unwrapApiData<T>(response: HttpResponse<T, unknown>): T {
  if (response.data == null) {
    throw malformedResponseProblem
  }

  return response.data
}
