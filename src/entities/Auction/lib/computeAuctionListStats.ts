import { AuctionListItem, TradingStatus } from '@/openapi/Api'

export interface AuctionListStats {
  total: number
  leading: number
  losing: number
  available: number
}

export const computeAuctionListStats = (items: AuctionListItem[], total = items.length): AuctionListStats => {
  return {
    total,
    leading: items.filter((item) => item.trading?.status_mobile === TradingStatus.Leading).length,
    losing: items.filter((item) => item.trading?.status_mobile === TradingStatus.Losing).length,
    available: items.filter((item) => item.trading?.can_set_bet).length,
  }
}
