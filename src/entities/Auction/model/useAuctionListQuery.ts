import { queryOptions, useQuery } from '@tanstack/react-query'

import { AuctionListRequest } from '@/openapi/Api'
import { api } from '@/shared/api'

import { auctionKeys, sameAuctionListFiltersExceptPage } from '../lib'

const isAbortError = (error: unknown) => {
  return error instanceof DOMException && error.name === 'AbortError'
}

const isNotFoundError = (error: unknown) => {
  return typeof error === 'object' && error !== null && 'status' in error && (error as Response).status === 404
}

export const auctionListQueryOptions = (filters: AuctionListRequest = {}) =>
  queryOptions({
    queryKey: auctionKeys.list(filters),
    queryFn: ({ signal }) => api.auctions.listAuctions(filters, { signal }).then(({ data }) => data),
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
    retry: (failureCount, error) => {
      if (isAbortError(error) || isNotFoundError(error)) {
        return false
      }

      return failureCount < 1
    },
  })
export const useAuctionListQuery = (filters: AuctionListRequest = {}) => {
  return useQuery(auctionListQueryOptions(filters))
}
