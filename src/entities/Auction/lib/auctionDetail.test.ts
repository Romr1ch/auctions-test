import { describe, expect, it } from 'vitest'

import {
  isAuctionAddressHidden,
  isAuctionBetsHistoryHidden,
  isAuctionCargoPriceHidden,
  sortAuctionRoutePoints,
} from '@/entities/Auction'
import { RoutePoint } from '@/openapi/Api'

describe('sortAuctionRoutePoints', () => {
  it('sorts points by row_num without mutating the source', () => {
    const points: RoutePoint[] = [{ row_num: 2 }, { row_num: 1 }]

    expect(sortAuctionRoutePoints(points).map((point) => point.row_num)).toEqual([1, 2])
    expect(points.map((point) => point.row_num)).toEqual([2, 1])
  })

  it('treats a missing row_num as zero', () => {
    expect(sortAuctionRoutePoints([{ row_num: 1 }, {}]).map((point) => point.row_num)).toEqual([undefined, 1])
  })
})

describe('isAuctionAddressHidden', () => {
  it('follows the trading flag', () => {
    expect(isAuctionAddressHidden({ hide_points_address_and_contacts: true })).toBe(true)
    expect(isAuctionAddressHidden({ hide_points_address_and_contacts: false })).toBe(false)
    expect(isAuctionAddressHidden({})).toBe(false)
  })
})

describe('isAuctionBetsHistoryHidden', () => {
  it('prefers the trading flag over the root one', () => {
    expect(isAuctionBetsHistoryHidden({ hide_bets_history: true, trading: { hide_bets_history: false } })).toBe(false)
    expect(isAuctionBetsHistoryHidden({ hide_bets_history: false, trading: { hide_bets_history: true } })).toBe(true)
  })

  it('falls back to the root flag when trading does not carry it', () => {
    expect(isAuctionBetsHistoryHidden({ hide_bets_history: true, trading: {} })).toBe(true)
    expect(isAuctionBetsHistoryHidden({ trading: {} })).toBe(false)
  })
})

describe('isAuctionCargoPriceHidden', () => {
  it('follows the no_view_cargo_price flag', () => {
    expect(isAuctionCargoPriceHidden({ no_view_cargo_price: true })).toBe(true)
    expect(isAuctionCargoPriceHidden({})).toBe(false)
  })
})
