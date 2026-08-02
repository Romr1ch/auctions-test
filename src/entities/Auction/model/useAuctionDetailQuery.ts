import { queryOptions, useQuery } from '@tanstack/react-query'

import { api } from '@/shared/api'

import { auctionKeys } from '../lib'

const isAbortError = (error: unknown) => {
  return error instanceof DOMException && error.name === 'AbortError'
}

export const auctionDetailQueryOptions = (auctionUuid: string) =>
  queryOptions({
    queryKey: auctionKeys.detail(auctionUuid),
    queryFn: ({ signal }) => api.auctions.getAuction(auctionUuid, { signal }).then(({ data }) => data),
    retry: (failureCount, error) => {
      if (isAbortError(error)) {
        return false
      }

      return failureCount < 1
    },
  })

export const useAuctionDetailQuery = (auctionUuid: string) => {
  return useQuery(auctionDetailQueryOptions(auctionUuid))
}
