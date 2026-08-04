import { AuctionListItem, AuctionListItemMain, AuctionListItemTrading, AuctionType, TradingStatus } from '@/openapi/Api'
import { to } from '@/shared/lib'

export interface AuctionCardCta {
  label: string
  disabled: boolean
  variant: 'primary' | 'secondary'
  href: 'bet' | 'bets' | 'detail'
}

interface AuctionTradingCtaSource {
  can_set_bet?: boolean
  status_mobile?: TradingStatus | AuctionListItemTrading['status_mobile']
  your?: { bet?: boolean } | null
}

export const getAuctionTradingCta = (trading?: AuctionTradingCtaSource, hideBetsHistory = false): AuctionCardCta => {
  const userStatus = trading?.status_mobile

  if (!trading?.can_set_bet) {
    if (!hideBetsHistory && (userStatus === TradingStatus.Winner || trading?.your?.bet)) {
      return { label: 'Смотреть ставки', disabled: false, variant: 'secondary', href: 'bets' }
    }

    return { label: 'Ставки недоступны', disabled: true, variant: 'primary', href: 'detail' }
  }

  if (userStatus === TradingStatus.Leading || trading?.your?.bet) {
    return { label: 'Изменить ставку', disabled: false, variant: 'primary', href: 'bet' }
  }

  return { label: 'Сделать ставку', disabled: false, variant: 'primary', href: 'bet' }
}

export const getAuctionCardCta = (item: AuctionListItem): AuctionCardCta => {
  return getAuctionTradingCta(item.trading)
}

export const getAuctionCtaLink = (href: AuctionCardCta['href'], auctionUuid: string) => {
  if (href === 'bet') {
    return to.auctionBet(auctionUuid)
  }

  if (href === 'bets') {
    return to.auctionBets(auctionUuid)
  }

  return to.auctionDetail(auctionUuid)
}

export const getAuctionCardAccentClass = (userStatus?: AuctionListItemTrading['status_mobile']) => {
  if (userStatus === TradingStatus.Leading) {
    return 'before:bg-success'
  }

  if (userStatus === TradingStatus.Losing) {
    return 'before:bg-warning'
  }

  return 'before:bg-transparent'
}

export const getAuctionStepLabel = (aucType?: AuctionListItemMain['auc_type']) => {
  if (aucType === AuctionType.FixPrice) {
    return 'фикс.'
  }

  return null
}
