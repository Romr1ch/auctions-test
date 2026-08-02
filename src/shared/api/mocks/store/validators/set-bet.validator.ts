import { AuctionShowResponse, AuctionType, SetBetRequest, ValidationError } from '@/openapi/Api'

const isStepValid = (price: number, step: number, origin: number) => {
  const diff = Math.abs(price - origin)
  const remainder = Math.round((diff % step) * 100) / 100
  return remainder === 0
}

export const validateSetBet = (auction: AuctionShowResponse, body: SetBetRequest): ValidationError[] => {
  const errors: ValidationError[] = []
  const { price } = body
  const trading = auction.trading
  const priceLimits = trading.price

  if (!Number.isFinite(price) || price <= 0) {
    errors.push({
      field: 'price',
      message: 'Цена должна быть больше 0',
      code: 'min_value',
    })
    return errors
  }

  if (!trading.can_set_bet) {
    errors.push({
      field: 'price',
      message: 'Ставка недоступна для этого аукциона',
      code: 'business_rule',
    })
    return errors
  }

  const aucType = auction.main.auc_type

  if (priceLimits?.min != null && price < priceLimits.min) {
    errors.push({
      field: 'price',
      message: `Цена не может быть меньше ${priceLimits.min}`,
      code: 'min_value',
    })
  }

  if (priceLimits?.max != null && price > priceLimits.max) {
    errors.push({
      field: 'price',
      message: `Цена не может быть больше ${priceLimits.max}`,
      code: 'max_value',
    })
  }

  if (aucType === AuctionType.Down && priceLimits?.available != null && price > priceLimits.available) {
    errors.push({
      field: 'price',
      message: `Для аукциона на понижение цена не может быть выше ${priceLimits.available}`,
      code: 'max_value',
    })
  }

  if (aucType === AuctionType.Up && priceLimits?.available != null && price < priceLimits.available) {
    errors.push({
      field: 'price',
      message: `Для аукциона на повышение цена не может быть ниже ${priceLimits.available}`,
      code: 'min_value',
    })
  }

  if (priceLimits?.step != null && priceLimits.step > 0 && priceLimits.available != null) {
    if (!isStepValid(price, priceLimits.step, priceLimits.available)) {
      errors.push({
        field: 'price',
        message: `Цена должна изменяться с шагом ${priceLimits.step}`,
        code: 'step',
      })
    }
  }

  return errors
}

export const createValidationProblem = (errors: ValidationError[]) => ({
  code: 'validation_failed' as const,
  title: 'Ошибка валидации',
  message: 'Запрос содержит некорректные поля.',
  errors,
})
