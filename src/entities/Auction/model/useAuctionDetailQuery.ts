import { queryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/shared/api'

import { auctionKeys } from '../lib'

export const auctionDetailQueryOptions = (auctionUuid: string) =>
  queryOptions({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: ({ signal }) => api.auctions.getAuction(auctionUuid, { signal }).then(({ data }) => data),
  })

export const useAuctionDetailQuery = (auctionUuid: string) => {
  return useQuery(auctionDetailQueryOptions(auctionUuid))
}
