import { describe, expect, it } from 'vitest'

import { AuctionShowResponse, AuctionType } from '@/openapi/Api'

import { createSetBetSchema } from './setBetSchema'

const createDetail = (params: {
  aucType: AuctionType
  min?: number
  max?: number
  step?: number
  available?: number
}): AuctionShowResponse =>
  ({
    main: { auc_type: params.aucType },
    trading: {
      price: {
        min: params.min,
        max: params.max,
        step: params.step,
        available: params.available,
      },
    },
  }) as AuctionShowResponse

describe('createSetBetSchema', () => {
  it('accepts valid price within limits', () => {
    const schema = createSetBetSchema(
      createDetail({
        aucType: AuctionType.Down,
        min: 10000,
        max: 50000,
        step: 500,
        available: 30000,
      }),
    )

    expect(schema.safeParse({ price: 29500 }).success).toBe(true)
  })

  it('rejects price below min', () => {
    const schema = createSetBetSchema(
      createDetail({
        aucType: AuctionType.Down,
        min: 10000,
        available: 30000,
        step: 500,
      }),
    )

    const result = schema.safeParse({ price: 9000 })

    expect(result.success).toBe(false)
  })

  it('rejects up auction price below available', () => {
    const schema = createSetBetSchema(
      createDetail({
        aucType: AuctionType.Up,
        available: 45500,
        step: 500,
      }),
    )

    const result = schema.safeParse({ price: 45000 })

    expect(result.success).toBe(false)
  })

  it('rejects down auction price above available', () => {
    const schema = createSetBetSchema(
      createDetail({
        aucType: AuctionType.Down,
        available: 31500,
        step: 500,
      }),
    )

    const result = schema.safeParse({ price: 32000 })

    expect(result.success).toBe(false)
  })

  it('rejects invalid step', () => {
    const schema = createSetBetSchema(
      createDetail({
        aucType: AuctionType.Down,
        available: 30000,
        step: 500,
      }),
    )

    const result = schema.safeParse({ price: 29750 })

    expect(result.success).toBe(false)
  })
})
