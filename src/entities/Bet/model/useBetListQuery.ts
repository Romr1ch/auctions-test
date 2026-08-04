import { queryOptions, useQuery } from '@tanstack/react-query'

import { betKeys, BetListParams } from '@/entities/Bet'
import { api, shouldRetryQuery, unwrapApiData } from '@/shared/api'

export const betListQueryOptions = (auctionUuid: string, params: BetListParams = {}) =>
  queryOptions({
    queryKey: betKeys.list(auctionUuid, params),
    queryFn: ({ signal }) =>
      api.auctions.listBets(auctionUuid, { all: params.all === true }, { signal }).then(unwrapApiData),
    retry: shouldRetryQuery,
  })

export const useBetListQuery = (auctionUuid: string, params: BetListParams = {}) => {
  return useQuery(betListQueryOptions(auctionUuid, params))
}
