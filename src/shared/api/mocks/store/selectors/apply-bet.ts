import { AuctionShowResponse, AuctionType, BetItem, SetBetRequest, TradingStatus } from '@/openapi/Api'

import { createBet, CURRENT_USER_SUBSCRIBER_ID, priceNoVat } from '../seed/auctions.seed'

const recalculateBetPlaces = (bets: BetItem[], aucType?: AuctionType): BetItem[] => {
  const activeBets = bets.filter((bet) => !bet.is_rejected)

  const sorted = [...activeBets].sort((left, right) => {
    const leftPrice = left.price_with_vat ?? 0
    const rightPrice = right.price_with_vat ?? 0

    if (aucType === AuctionType.Up) {
      return rightPrice - leftPrice
    }

    return leftPrice - rightPrice
  })

  const placeMap = new Map<number, number>()
  sorted.forEach((bet, index) => {
    if (bet.id != null) {
      placeMap.set(bet.id, index + 1)
    }
  })

  const bestBet = sorted[0]

  return bets.map((bet) => ({
    ...bet,
    place: bet.is_rejected ? bet.place : (placeMap.get(bet.id ?? -1) ?? bet.place),
    is_win: !bet.is_rejected && bet.id === bestBet?.id,
  }))
}

export const applyBet = (
  auctionUuid: string,
  auctions: Map<string, AuctionShowResponse>,
  betsByAuction: Map<string, BetItem[]>,
  body: SetBetRequest,
): AuctionShowResponse | null => {
  const auction = auctions.get(auctionUuid)

  if (!auction) {
    return null
  }

  const auctionId = auction.main.id ?? 0
  const aucType = auction.main.auc_type
  const existingBets = betsByAuction.get(auctionUuid) ?? []

  const newBet = createBet({
    auctionId,
    subscriberId: CURRENT_USER_SUBSCRIBER_ID,
    priceWithVat: body.price,
    organizationName: 'Моя компания',
    createdAt: new Date().toISOString(),
  })

  // Повторная ставка заменяет предыдущую активную ставку пользователя: иначе один участник
  // занимает несколько мест в рейтинге.
  const betsWithoutUserActiveBet = existingBets.filter(
    (bet) => bet.is_rejected || bet.subscriber_id !== CURRENT_USER_SUBSCRIBER_ID,
  )

  const nextBets = recalculateBetPlaces([newBet, ...betsWithoutUserActiveBet], aucType)
  betsByAuction.set(auctionUuid, nextBets)

  const userBet = nextBets.find((bet) => bet.subscriber_id === CURRENT_USER_SUBSCRIBER_ID && !bet.is_rejected)
  const isLeading = userBet?.place === 1

  const updated: AuctionShowResponse = {
    ...auction,
    trading: {
      ...auction.trading,
      is_bidder: true,
      can_set_bet: auction.trading.can_set_bet ?? true,
      status_mobile: isLeading ? TradingStatus.Leading : TradingStatus.Losing,
      price: {
        ...auction.trading.price,
        current: body.price,
        current_no_vat: priceNoVat(body.price),
        available:
          aucType === AuctionType.Up
            ? body.price + (auction.trading.price?.step ?? 500)
            : body.price - (auction.trading.price?.step ?? 500),
        available_no_vat:
          aucType === AuctionType.Up
            ? priceNoVat(body.price + (auction.trading.price?.step ?? 500))
            : priceNoVat(body.price - (auction.trading.price?.step ?? 500)),
        price_per_km:
          auction.cargo.distance && auction.cargo.distance > 0
            ? Math.round((priceNoVat(body.price) / auction.cargo.distance) * 100) / 100
            : 0,
      },
      your: {
        bet: true,
        last_bet: body.price,
        last_bet_with_vat: body.price,
        win: isLeading,
      },
    },
  }

  auctions.set(auctionUuid, updated)

  return updated
}
