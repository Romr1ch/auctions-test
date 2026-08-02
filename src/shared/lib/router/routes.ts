export const RoutePath = {
  auctionList: '/',
  auctionDetail: '/auctions/$auctionUuid',
  auctionBets: '/auctions/$auctionUuid/bets',
  auctionBet: '/auctions/$auctionUuid/bet',
} as const

export type RoutePath = (typeof RoutePath)[keyof typeof RoutePath]
