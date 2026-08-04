import { useAuctionDetailQuery } from '@/entities/Auction'
import { useQueryView } from '@/shared/lib'

export const useAuctionDetailQueryView = (auctionUuid: string) => {
  const detail = useAuctionDetailQuery(auctionUuid)
  const view = useQueryView(detail)

  return {
    detail,
    ...view,
  }
}
