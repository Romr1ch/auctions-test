import { queryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/shared/api'

import { betKeys } from '../lib'

export const betListQueryOptions = (auctionUuid: string, isAll = false) =>
  queryOptions({
    queryKey: betKeys.list(auctionUuid, isAll),
    queryFn: () => api.auctions.listBets(auctionUuid, { all: isAll }).then(({ data }) => data),
  })

export const useBetListQuery = (auctionUuid: string, isAll = false) => {
  return useQuery(betListQueryOptions(auctionUuid, isAll))
}
