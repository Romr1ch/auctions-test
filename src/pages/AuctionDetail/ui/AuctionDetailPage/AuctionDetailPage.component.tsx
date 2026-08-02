import { FC } from 'react'
import { useParams } from '@tanstack/react-router'

import { RoutePath } from '@/shared/lib'
import { AuctionDetailWidget } from '@/widgets/AuctionDetail'

export const AuctionDetailPage: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionDetail })

  return <AuctionDetailWidget auctionUuid={auctionUuid} />
}
