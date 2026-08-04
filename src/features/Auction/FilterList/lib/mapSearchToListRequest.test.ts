import { describe, expect, it } from 'vitest'

import { countActiveFilters, mapSearchToListRequest } from '@/features/Auction/FilterList'
import { AuctionType, TradingStatus } from '@/openapi/Api'
import { defaultAuctionListSearch } from '@/shared/lib'

describe('mapSearchToListRequest', () => {
  it('maps defaults to list request', () => {
    expect(mapSearchToListRequest(defaultAuctionListSearch)).toEqual({
      page: 1,
      per_page: 6,
    })
  })

  it('maps text filters and skips empty values', () => {
    expect(
      mapSearchToListRequest({
        ...defaultAuctionListSearch,
        cargo_num: '00000001002',
        load_city: 'Москва',
        unload_city: '',
      }),
    ).toEqual({
      page: 1,
      per_page: 6,
      cargo_num: '00000001002',
      load_city: 'Москва',
    })
  })

  it('maps load dates to ISO range', () => {
    expect(
      mapSearchToListRequest({
        ...defaultAuctionListSearch,
        load_date_from: '2026-05-01',
        load_date_to: '2026-05-31',
      }),
    ).toMatchObject({
      load_date_from: '2026-05-01T00:00:00+03:00',
      load_date_to: '2026-05-31T23:59:59+03:00',
    })
  })

  it('maps quick filter leading to trading status', () => {
    expect(
      mapSearchToListRequest({
        ...defaultAuctionListSearch,
        quick: 'leading',
      }),
    ).toMatchObject({
      status: [TradingStatus.Leading],
    })
  })

  it('maps CSV statuses and auc types', () => {
    expect(
      mapSearchToListRequest({
        ...defaultAuctionListSearch,
        statuses: '1,2',
        auc_types: `${AuctionType.Up},${AuctionType.Down}`,
      }),
    ).toMatchObject({
      statuses: [1, 2],
      auc_type: [AuctionType.Up, AuctionType.Down],
    })
  })

  it('ignores user_status when quick filter is active', () => {
    const request = mapSearchToListRequest({
      ...defaultAuctionListSearch,
      quick: 'available',
      user_status: TradingStatus.Winner,
    })

    expect(request.is_available).toBe(true)
    expect(request.status).toBeUndefined()
  })

  it('drops values that are not part of the API enums', () => {
    const request = mapSearchToListRequest({
      ...defaultAuctionListSearch,
      auc_types: `${AuctionType.Up},garbage,${AuctionType.Unknown}`,
      user_status: `${TradingStatus.Leading},garbage`,
    })

    expect(request.auc_type).toEqual([AuctionType.Up])
    expect(request.status).toEqual([TradingStatus.Leading])
  })

  it('maps user_status when quick is all', () => {
    expect(
      mapSearchToListRequest({
        ...defaultAuctionListSearch,
        user_status: `${TradingStatus.Leading},${TradingStatus.Losing}`,
      }),
    ).toMatchObject({
      status: [TradingStatus.Leading, TradingStatus.Losing],
    })
  })
})

describe('countActiveFilters', () => {
  it('returns zero for default search', () => {
    expect(countActiveFilters(defaultAuctionListSearch)).toBe(0)
  })

  it('counts each independent filter once', () => {
    expect(
      countActiveFilters({
        ...defaultAuctionListSearch,
        cargo_num: '00000001002',
        load_city: 'Москва',
        is_bidder: true,
        quick: 'leading',
      }),
    ).toBe(4)
  })

  it('counts a date range as a single filter', () => {
    expect(
      countActiveFilters({
        ...defaultAuctionListSearch,
        load_date_from: '2026-05-01',
        load_date_to: '2026-05-31',
      }),
    ).toBe(1)
  })
})
