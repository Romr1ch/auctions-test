import { useQuery } from '@tanstack/react-query'

import { auctionListOverviewQueryOptions, AuctionListStats, computeAuctionListStats } from '@/entities/Auction'
import { AuctionListResponseBase } from '@/openapi/Api'

export const selectAuctionListStats = (response: AuctionListResponseBase): AuctionListStats => {
  return computeAuctionListStats(response.data ?? [], response.meta?.total ?? 0)
}

export const useAuctionListStatsQuery = () => {
  return useQuery({
    ...auctionListOverviewQueryOptions(),
    select: selectAuctionListStats,
  })
}
