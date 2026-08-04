import { useQueryClient } from '@tanstack/react-query'

import { auctionDetailQueryOptions } from '@/entities/Auction'

/** Прогревает детальную карточку заранее, чтобы переход по ссылке из списка открывался без скелетона. */
export const usePrefetchAuctionDetail = (auctionUuid?: string) => {
  const queryClient = useQueryClient()

  return () => {
    if (!auctionUuid) {
      return
    }

    void queryClient.prefetchQuery(auctionDetailQueryOptions(auctionUuid))
  }
}
