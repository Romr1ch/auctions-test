import { z } from 'zod'

import { AuctionShowResponse, AuctionType } from '@/openapi/Api'
import { isStepValid } from '@/shared/lib'

export const createSetBetSchema = (detail: AuctionShowResponse) => {
  const priceLimits = detail.trading.price
  const aucType = detail.main.auc_type

  return z.object({
    price: z
      .number({ error: 'Введите цену' })
      .positive('Цена должна быть больше 0')
      .superRefine((price, context) => {
        if (priceLimits?.min != null && price < priceLimits.min) {
          context.addIssue({
            code: 'custom',
            message: `Цена не может быть меньше ${priceLimits.min}`,
          })
        }

        if (priceLimits?.max != null && price > priceLimits.max) {
          context.addIssue({
            code: 'custom',
            message: `Цена не может быть больше ${priceLimits.max}`,
          })
        }

        if (aucType === AuctionType.Down && priceLimits?.available != null && price > priceLimits.available) {
          context.addIssue({
            code: 'custom',
            message: `Для понижения цена не может быть выше ${priceLimits.available}`,
          })
        }

        if (aucType === AuctionType.Up && priceLimits?.available != null && price < priceLimits.available) {
          context.addIssue({
            code: 'custom',
            message: `Для повышения цена не может быть ниже ${priceLimits.available}`,
          })
        }

        if (
          priceLimits?.step != null &&
          priceLimits.step > 0 &&
          priceLimits.available != null &&
          !isStepValid(price, priceLimits.step, priceLimits.available)
        ) {
          context.addIssue({
            code: 'custom',
            message: `Цена должна изменяться с шагом ${priceLimits.step}`,
          })
        }
      }),
  })
}

export type SetBetFormValues = z.infer<ReturnType<typeof createSetBetSchema>>

export const getSetBetDefaultPrice = (detail: AuctionShowResponse): number | undefined => {
  return detail.trading.price?.available ?? undefined
}
