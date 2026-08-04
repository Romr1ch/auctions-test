import { BidMeasurementType, OperationType, PaymentDelayType } from '@/openapi/Api'

export const operationTypeLabel: Partial<Record<OperationType, string>> = {
  [OperationType.Loading]: 'Погрузка',
  [OperationType.Unloading]: 'Выгрузка',
}

export const paymentDelayTypeLabel: Partial<Record<PaymentDelayType, string>> = {
  [PaymentDelayType.CalendarDays]: 'календарных дней',
  [PaymentDelayType.WorkDays]: 'рабочих дней',
}

export const bidMeasurementTypeLabel: Partial<Record<BidMeasurementType, string>> = {
  [BidMeasurementType.PerRoute]: 'за рейс',
  [BidMeasurementType.PerKm]: 'за км',
}

/** Коды ISO 4217 numeric, которые приходят в payment.currency_code и cargo.currency. */
const currencyLabelByCode: Record<string, string> = {
  643: 'RUB',
  840: 'USD',
  978: 'EUR',
  933: 'BYN',
  398: 'KZT',
  156: 'CNY',
}

export const currencyLabel = (code?: string | number | null) => {
  if (code == null || code === '') {
    return null
  }

  return currencyLabelByCode[String(code)] ?? String(code)
}
