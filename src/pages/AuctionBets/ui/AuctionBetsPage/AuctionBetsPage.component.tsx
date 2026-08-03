import { FC } from 'react'
import { useParams } from '@tanstack/react-router'

import { RoutePath } from '@/shared/lib'
import { AuctionBetsWidget } from '@/widgets/AuctionBets'

export const AuctionBetsPage: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionBets })

  return <AuctionBetsWidget auctionUuid={auctionUuid} />
}
