import { AuctionListRequest, AuctionType, TradingStatus, ValidationError } from '@/openapi/Api'

const MAX_PER_PAGE = 100

const aucTypeValues = new Set<string>(Object.values(AuctionType))
const tradingStatusValues = new Set<string>(Object.values(TradingStatus))

const isPositiveInteger = (value: number) => Number.isInteger(value) && value > 0

const isParsableDate = (value: string) => !Number.isNaN(new Date(value).getTime())

export const validateListRequest = (body: AuctionListRequest): ValidationError[] => {
  const errors: ValidationError[] = []

  if (body.page != null && !isPositiveInteger(body.page)) {
    errors.push({ field: 'page', message: 'Номер страницы должен быть целым числом больше 0.', code: 'min_value' })
  }

  if (body.per_page != null && (!isPositiveInteger(body.per_page) || body.per_page > MAX_PER_PAGE)) {
    errors.push({
      field: 'per_page',
      message: `Значение должно быть от 1 до ${MAX_PER_PAGE}.`,
      code: 'max_value',
    })
  }

  for (const field of ['current_price_from', 'current_price_to'] as const) {
    const value = body[field]

    if (value != null && (!Number.isFinite(value) || value < 0)) {
      errors.push({ field, message: 'Цена не может быть отрицательной.', code: 'min_value' })
    }
  }

  if (
    body.current_price_from != null &&
    body.current_price_to != null &&
    body.current_price_from > body.current_price_to
  ) {
    errors.push({
      field: 'current_price_to',
      message: 'Верхняя граница цены не может быть меньше нижней.',
      code: 'min_value',
    })
  }

  for (const field of ['load_date_from', 'load_date_to'] as const) {
    const value = body[field]

    if (value != null && !isParsableDate(value)) {
      errors.push({ field, message: 'Дата должна быть в формате ISO 8601.', code: 'invalid_format' })
    }
  }

  if (body.auc_type?.some((value) => !aucTypeValues.has(value))) {
    errors.push({ field: 'auc_type', message: 'Недопустимый тип аукциона.', code: 'invalid_value' })
  }

  if (body.status?.some((value) => !tradingStatusValues.has(value))) {
    errors.push({ field: 'status', message: 'Недопустимый торговый статус.', code: 'invalid_value' })
  }

  if (body.statuses?.some((value) => !Number.isInteger(value))) {
    errors.push({ field: 'statuses', message: 'Статус аукциона должен быть целым числом.', code: 'invalid_value' })
  }

  return errors
}
