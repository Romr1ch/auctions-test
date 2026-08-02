import { AuctionListItem, AuctionListItemMain, AuctionListItemTrading, AuctionType, TradingStatus } from '@/openapi/Api'

export interface AuctionCardCta {
  label: string
  disabled: boolean
  variant: 'primary' | 'secondary'
  href: 'bet' | 'bets' | 'detail'
}

export const getAuctionCardCta = (item: AuctionListItem): AuctionCardCta => {
  const canSetBet = item.trading?.can_set_bet ?? false
  const userStatus = item.trading?.status_mobile
  const hasUserBet = item.trading?.your?.bet ?? false

  if (!canSetBet) {
    if (userStatus === TradingStatus.Winner || hasUserBet) {
      return { label: 'Смотреть ставки', disabled: false, variant: 'secondary', href: 'bets' }
    }

    return { label: 'Ставки недоступны', disabled: true, variant: 'primary', href: 'detail' }
  }

  if (userStatus === TradingStatus.Leading || hasUserBet) {
    return { label: 'Изменить ставку', disabled: false, variant: 'primary', href: 'bet' }
  }

  return { label: 'Сделать ставку', disabled: false, variant: 'primary', href: 'bet' }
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
