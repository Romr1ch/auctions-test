import { FC } from 'react'

import { AuctionDetailWidget } from '@/widgets/AuctionDetail'

export interface AuctionDetailPageProps {
  auctionUuid: string
}

export const AuctionDetailPage: FC<AuctionDetailPageProps> = ({ auctionUuid }) => {
  return <AuctionDetailWidget auctionUuid={auctionUuid} />
}
