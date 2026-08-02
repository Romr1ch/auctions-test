import { defaultAuctionListSearch } from '@/shared/lib'

import { RoutePath } from './routes'

class To {
  auctionList = () =>
    ({
      to: RoutePath.auctionList,
      search: defaultAuctionListSearch,
    }) as const

  auctionDetail = (auctionUuid: string) =>
    ({
      to: RoutePath.auctionDetail,
      params: { auctionUuid },
    }) as const

  auctionBets = (auctionUuid: string) =>
    ({
      to: RoutePath.auctionBets,
      params: { auctionUuid },
    }) as const

  auctionBet = (auctionUuid: string) =>
    ({
      to: RoutePath.auctionBet,
      params: { auctionUuid },
    }) as const
}

export const to = new To()
