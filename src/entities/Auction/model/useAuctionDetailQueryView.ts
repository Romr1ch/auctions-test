import { useEffect } from 'react'

import { useAuctionDetailQuery } from '@/entities/Auction'

import { getAuctionQueryViewState } from '../lib'

export const useAuctionDetailQueryView = (auctionUuid: string) => {
  const detail = useAuctionDetailQuery(auctionUuid)
  const viewState = getAuctionQueryViewState(detail)

  useEffect(() => {
    if (viewState.showEmptyFallback) {
      void detail.refetch()
    }
  }, [viewState.showEmptyFallback, detail.refetch])

  const retry = () => {
    void detail.refetch()
  }

  return {
    detail,
    retry,
    ...viewState,
  }
}
