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
