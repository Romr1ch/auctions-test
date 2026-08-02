import { serializeAuctionListFilters } from '@/entities/Auction'
import { AuctionListRequest } from '@/openapi/Api'

class AuctionKeys {
  root = ['auctions']

  lists = () => [...this.root, 'list']

  list = (filters: AuctionListRequest) => [...this.lists(), serializeAuctionListFilters(filters)]

  details = () => [...this.root, 'detail']

  detail = (auctionUuid: string) => [...this.details(), auctionUuid]
}

export const auctionKeys = new AuctionKeys()
