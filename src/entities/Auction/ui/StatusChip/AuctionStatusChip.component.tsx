import { FC } from 'react'
import { Chip } from '@heroui/react'
import { cn } from '@heroui/styles'

import { auctionStatusLabel, isActiveAuctionStatus, isClosedAuctionStatus } from '@/entities/Auction'
import { AuctionListItemTrading, AuctionStatus } from '@/openapi/Api'

export interface AuctionStatusChipProps {
  status?: AuctionListItemTrading['status']
}

export const AuctionStatusChip: FC<AuctionStatusChipProps> = ({ status }) => {
  if (!status || status === 'Unknown') {
    return null
  }

  const chipClassName = cn('flex', {
    'bg-default text-muted': isClosedAuctionStatus(status as AuctionStatus),
    'bg-info-soft text-info-soft-foreground': isActiveAuctionStatus(status as AuctionStatus),
  })

  return (
    <Chip
      variant='soft'
      size='sm'
      className={chipClassName}
    >
      {auctionStatusLabel[status as Exclude<AuctionStatus, AuctionStatus.Unknown>]}
    </Chip>
  )
}
