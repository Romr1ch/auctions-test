import { getBetListStats, useBetListQuery } from '@/entities/Bet'
import { useQueryView } from '@/shared/lib'

export const useBetListQueryView = (auctionUuid: string) => {
  const betsQuery = useBetListQuery(auctionUuid, { all: true })
  const view = useQueryView(betsQuery)
  const bets = betsQuery.data?.bets ?? []

  return {
    betsQuery,
    bets,
    stats: getBetListStats(bets),
    isEmpty: view.hasData && bets.length === 0,
    ...view,
  }
}
