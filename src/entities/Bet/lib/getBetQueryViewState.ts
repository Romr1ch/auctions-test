import { UseQueryResult } from '@tanstack/react-query'

import { BetListResponse } from '@/openapi/Api'

export const getBetQueryViewState = (query: UseQueryResult<BetListResponse | undefined>) => {
  const hasData = query.data !== undefined
  const showInitialLoading = !hasData && (query.isPending || query.isFetching)
  const showErrorState = !hasData && query.isError
  const showEmptyFallback = !hasData && !showInitialLoading && !showErrorState

  return {
    bets: query.data?.bets ?? [],
    hasData,
    showInitialLoading,
    showErrorState,
    showEmptyFallback,
  }
}
