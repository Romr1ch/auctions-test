import { describe, expect, it } from 'vitest'

import { parseAuctionListSearch } from '@/features/Auction/FilterList'
import { defaultAuctionListSearch } from '@/shared/lib'

describe('parseAuctionListSearch', () => {
  it('returns defaults for empty search', () => {
    expect(parseAuctionListSearch({})).toEqual(defaultAuctionListSearch)
  })

  it('coerces page and trims cargo_num', () => {
    expect(parseAuctionListSearch({ page: '3', cargo_num: '  12345  ' })).toMatchObject({
      page: 3,
      cargo_num: '12345',
    })
  })

  it('falls back on invalid page', () => {
    expect(parseAuctionListSearch({ page: '0' })).toMatchObject({ page: 1 })
    expect(parseAuctionListSearch({ page: '-1' })).toMatchObject({ page: 1 })
  })

  it('parses boolean flags from strings', () => {
    expect(parseAuctionListSearch({ is_available: 'true', is_bidder: 'false' })).toMatchObject({
      is_available: true,
      is_bidder: false,
    })
  })

  it('falls back quick filter to all', () => {
    expect(parseAuctionListSearch({ quick: 'invalid' })).toMatchObject({ quick: 'all' })
  })

  it('parses optional price range', () => {
    expect(parseAuctionListSearch({ price_from: '1000', price_to: '50000' })).toMatchObject({
      price_from: 1000,
      price_to: 50000,
    })
  })
})
