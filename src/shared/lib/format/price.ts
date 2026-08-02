export const formatPrice = (value: number) => new Intl.NumberFormat('ru-RU').format(value)

export const formatPriceRub = (value: number) => `${formatPrice(value)} ₽`
