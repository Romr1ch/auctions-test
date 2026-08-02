import { FC } from 'react'
import { useParams } from '@tanstack/react-router'

import { RoutePath } from '@/shared/lib'
import { AuctionBetWidget } from '@/widgets/AuctionBet'

export const AuctionBetPage: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionBet })

  return <AuctionBetWidget auctionUuid={auctionUuid} />
}
