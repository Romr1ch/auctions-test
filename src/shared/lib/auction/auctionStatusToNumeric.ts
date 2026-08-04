import { AuctionStatus } from '@/openapi/Api'

const numericByAuctionStatus: Partial<Record<AuctionStatus, number>> = {
  [AuctionStatus.Planning]: 1,
  [AuctionStatus.Auction]: 2,
  [AuctionStatus.DeterminateWinner]: 3,
  [AuctionStatus.WaitDeal]: 4,
  [AuctionStatus.InProgress]: 5,
  [AuctionStatus.Finished]: 6,
  [AuctionStatus.Stopped]: 7,
}

export const auctionStatusToNumeric = (status?: AuctionStatus): number | undefined => {
  if (!status) {
    return undefined
  }

  return numericByAuctionStatus[status]
}
