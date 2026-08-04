import { FC } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { AuctionDetailPageShell } from '@/entities/Auction'
import { to } from '@/shared/lib'
import { AuctionDetailContent } from '@/widgets/AuctionDetail'

export interface AuctionDetailWidgetProps {
  auctionUuid: string
}

export const AuctionDetailWidget: FC<AuctionDetailWidgetProps> = ({ auctionUuid }) => {
  return (
    <AuctionDetailPageShell
      auctionUuid={auctionUuid}
      backLink={
        <Link
          {...to.auctionList()}
          className='inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground'
        >
          <ArrowLeft
            className='size-4'
            aria-hidden='true'
          />
          К списку
        </Link>
      }
    >
      {(detail) => (
        <AuctionDetailContent
          auctionUuid={auctionUuid}
          detail={detail}
        />
      )}
    </AuctionDetailPageShell>
  )
}
