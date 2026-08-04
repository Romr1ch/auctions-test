import { queryOptions, useQuery } from '@tanstack/react-query'

import { auctionKeys, sameAuctionListFiltersExceptPage } from '@/entities/Auction'
import { AuctionListRequest } from '@/openapi/Api'
import { api, shouldRetryQuery, unwrapApiData } from '@/shared/api'

/** Страница берётся с запасом, чтобы одним запросом закрыть агрегаты и справочники по списку. */
const overviewFilters: AuctionListRequest = { page: 1, per_page: 100 }

export const auctionListQueryOptions = (filters: AuctionListRequest = {}) =>
  queryOptions({
    queryKey: auctionKeys.list(filters),
    queryFn: ({ signal }) => api.auctions.listAuctions(filters, { signal }).then(unwrapApiData),
    placeholderData: (previousData, previousQuery) => {
      if (!previousData || !previousQuery) {
        return undefined
      }

      const previousFilters = previousQuery.queryKey.at(-1)

      if (typeof previousFilters !== 'object' || previousFilters == null) {
        return undefined
      }

      return sameAuctionListFiltersExceptPage(previousFilters as AuctionListRequest, filters) ? previousData : undefined
    },
    retry: shouldRetryQuery,
  })

export const auctionListOverviewQueryOptions = () => auctionListQueryOptions(overviewFilters)

export const useAuctionListQuery = (filters: AuctionListRequest = {}) => {
  return useQuery(auctionListQueryOptions(filters))
}
