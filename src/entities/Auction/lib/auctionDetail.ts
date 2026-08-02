import { AuctionShowResponse, AuctionShowTrading, RoutePoint } from '@/openapi/Api'

export const sortAuctionRoutePoints = (routes: RoutePoint[]) =>
  [...routes].sort((left, right) => (left.row_num ?? 0) - (right.row_num ?? 0))

export const isAuctionAddressHidden = (trading: Pick<AuctionShowTrading, 'hide_points_address_and_contacts'>) =>
  Boolean(trading.hide_points_address_and_contacts)

export const isAuctionBetsHistoryHidden = (detail: Pick<AuctionShowResponse, 'hide_bets_history' | 'trading'>) =>
  Boolean(detail.trading.hide_bets_history ?? detail.hide_bets_history)

export const isAuctionCargoPriceHidden = (trading: Pick<AuctionShowTrading, 'no_view_cargo_price'>) =>
  Boolean(trading.no_view_cargo_price)
