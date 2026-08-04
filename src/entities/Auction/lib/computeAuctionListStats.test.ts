import { describe, expect, it } from 'vitest'

import { computeAuctionListStats } from '@/entities/Auction'
import { AuctionListItem, TradingStatus } from '@/openapi/Api'

const item = (trading: AuctionListItem['trading']): AuctionListItem => ({ trading })

describe('computeAuctionListStats', () => {
  it('returns zeros for an empty page', () => {
    expect(computeAuctionListStats([])).toEqual({ total: 0, leading: 0, losing: 0, available: 0 })
  })

  it('counts user states and available lots on the page', () => {
    const items = [
      item({ status_mobile: TradingStatus.Leading, can_set_bet: true }),
      item({ status_mobile: TradingStatus.Losing, can_set_bet: true }),
      item({ status_mobile: TradingStatus.Losing, can_set_bet: false }),
      item({ status_mobile: TradingStatus.NotParticipating }),
      item(undefined),
    ]

    expect(computeAuctionListStats(items)).toEqual({ total: 5, leading: 1, losing: 2, available: 2 })
  })

  it('keeps the server total when it differs from the page size', () => {
    expect(computeAuctionListStats([item({ status_mobile: TradingStatus.Leading })], 42)).toMatchObject({
      total: 42,
      leading: 1,
    })
  })
})
