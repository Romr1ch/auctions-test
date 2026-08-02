import { UseQueryResult } from '@tanstack/react-query'

import { AuctionShowResponse } from '@/openapi/Api'

export const getAuctionQueryViewState = (query: UseQueryResult<AuctionShowResponse>) => {
  const hasData = Boolean(query.data)
  const showInitialLoading = !hasData && (query.isPending || query.isFetching)
  const showErrorState = !hasData && query.isError
  const showEmptyFallback = !hasData && !showInitialLoading && !showErrorState

  return {
    hasData,
    showInitialLoading,
    showErrorState,
    showEmptyFallback,
  }
}
