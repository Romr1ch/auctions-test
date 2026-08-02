export const isStepValid = (price: number, step: number, origin: number) => {
  const diff = Math.abs(price - origin)
  const remainder = Math.round((diff % step) * 100) / 100

  return remainder === 0
}
