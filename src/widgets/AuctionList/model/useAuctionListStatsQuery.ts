import { useQuery } from '@tanstack/react-query'

import { auctionListQueryOptions, AuctionListStats, computeAuctionListStats } from '@/entities/Auction'
import { AuctionListResponseBase } from '@/openapi/Api'

export const selectAuctionListStats = (response: AuctionListResponseBase): AuctionListStats => {
  return computeAuctionListStats(response.data ?? [], response.meta?.total ?? 0)
}

export const useAuctionListStatsQuery = () => {
  return useQuery({
    ...auctionListQueryOptions({ per_page: 100, page: 1 }),
    select: selectAuctionListStats,
  })
}
