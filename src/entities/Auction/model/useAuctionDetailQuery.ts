import { queryOptions, useQuery } from '@tanstack/react-query'

import { auctionKeys } from '@/entities/Auction'
import { api, shouldRetryQuery, unwrapApiData } from '@/shared/api'

export const auctionDetailQueryOptions = (auctionUuid: string) =>
  queryOptions({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: ({ signal }) => api.auctions.getAuction(auctionUuid, { signal }).then(unwrapApiData),
    retry: shouldRetryQuery,
  })

export const useAuctionDetailQuery = (auctionUuid: string) => {
  return useQuery(auctionDetailQueryOptions(auctionUuid))
}
