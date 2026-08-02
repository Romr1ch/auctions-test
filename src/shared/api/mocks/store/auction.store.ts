import { AuctionListItem, AuctionShowResponse, BetItem } from '@/openapi/Api'

import { createAuctionSeeds } from './seed/auctions.seed'
import { detailToListItem } from './selectors/detail-to-list-item'

export interface MockDb {
  auctions: Map<string, AuctionShowResponse>
  bets: Map<string, BetItem[]>
  listItems: Map<string, AuctionListItem>
}

const buildMockDb = (): MockDb => {
  const seeds = createAuctionSeeds()
  const auctions = new Map<string, AuctionShowResponse>()
  const bets = new Map<string, BetItem[]>()
  const listItems = new Map<string, AuctionListItem>()

  seeds.forEach(({ uuid, detail, bets: seedBets }) => {
    auctions.set(uuid, detail)
    bets.set(uuid, seedBets)
    listItems.set(uuid, detailToListItem(detail))
  })

  return { auctions, bets, listItems }
}

export const mockDb = buildMockDb()

export const resetMockDb = () => {
  const fresh = buildMockDb()
  mockDb.auctions = fresh.auctions
  mockDb.bets = fresh.bets
  mockDb.listItems = fresh.listItems
}

export const getAuctionUuid = (detail: AuctionShowResponse) => detail.main.order_uid ?? ''
