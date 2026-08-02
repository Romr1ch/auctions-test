import { queryOptions, useQuery } from '@tanstack/react-query'

import { AuctionListRequest } from '@/openapi/Api'
import { api } from '@/shared/api'

import { auctionKeys } from '../lib'

export const auctionListQueryOptions = (filters: AuctionListRequest = {}) =>
  queryOptions({
    queryKey: auctionKeys.list(filters),
    queryFn: () => api.auctions.listAuctions(filters).then(({ data }) => data),
  })

export const useAuctionListQuery = (filters: AuctionListRequest = {}) => {
  return useQuery(auctionListQueryOptions(filters))
}
