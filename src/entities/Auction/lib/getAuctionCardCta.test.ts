import { describe, expect, it } from 'vitest'

import {
  getAuctionCardAccentClass,
  getAuctionCardCta,
  getAuctionStepLabel,
  getAuctionTradingCta,
} from '@/entities/Auction'
import { AuctionListItem, AuctionType, TradingStatus } from '@/openapi/Api'

describe('getAuctionTradingCta', () => {
  it('offers a new bet when trading is open and the user has not participated', () => {
    expect(getAuctionTradingCta({ can_set_bet: true, status_mobile: TradingStatus.NotParticipating })).toMatchObject({
      label: 'Сделать ставку',
      href: 'bet',
      disabled: false,
    })
  })

  it('offers to change the bet when the user already leads', () => {
    expect(getAuctionTradingCta({ can_set_bet: true, status_mobile: TradingStatus.Leading })).toMatchObject({
      label: 'Изменить ставку',
      href: 'bet',
    })
  })

  it('offers to change the bet when the user has a bet but is outbid', () => {
    expect(
      getAuctionTradingCta({ can_set_bet: true, status_mobile: TradingStatus.Losing, your: { bet: true } }),
    ).toMatchObject({
      label: 'Изменить ставку',
      href: 'bet',
    })
  })

  it('sends the winner to the bets history when trading is closed', () => {
    expect(getAuctionTradingCta({ can_set_bet: false, status_mobile: TradingStatus.Winner })).toMatchObject({
      label: 'Смотреть ставки',
      href: 'bets',
      disabled: false,
    })
  })

  it('disables the cta when trading is closed and the user did not bid', () => {
    expect(getAuctionTradingCta({ can_set_bet: false, status_mobile: TradingStatus.NotParticipating })).toMatchObject({
      label: 'Ставки недоступны',
      href: 'detail',
      disabled: true,
    })
  })

  it('disables the cta instead of linking the history when the organizer hides it', () => {
    expect(getAuctionTradingCta({ can_set_bet: false, status_mobile: TradingStatus.Winner }, true)).toMatchObject({
      label: 'Ставки недоступны',
      href: 'detail',
      disabled: true,
    })
  })

  it('disables the cta for an empty trading block', () => {
    expect(getAuctionTradingCta()).toMatchObject({ disabled: true, href: 'detail' })
  })
})

describe('getAuctionCardCta', () => {
  it('derives the cta from the list item trading block', () => {
    const item: AuctionListItem = { trading: { can_set_bet: true, your: { bet: true } } }

    expect(getAuctionCardCta(item)).toMatchObject({ label: 'Изменить ставку' })
  })
})

describe('getAuctionCardAccentClass', () => {
  it('marks leading and losing states with distinct accents', () => {
    expect(getAuctionCardAccentClass(TradingStatus.Leading)).toBe('before:bg-success')
    expect(getAuctionCardAccentClass(TradingStatus.Losing)).toBe('before:bg-warning')
  })

  it('stays transparent for the remaining states', () => {
    expect(getAuctionCardAccentClass(TradingStatus.Winner)).toBe('before:bg-transparent')
    expect(getAuctionCardAccentClass()).toBe('before:bg-transparent')
  })
})

describe('getAuctionStepLabel', () => {
  it('labels only fixed price auctions', () => {
    expect(getAuctionStepLabel(AuctionType.FixPrice)).toBe('фикс.')
    expect(getAuctionStepLabel(AuctionType.Up)).toBeNull()
    expect(getAuctionStepLabel()).toBeNull()
  })
})
