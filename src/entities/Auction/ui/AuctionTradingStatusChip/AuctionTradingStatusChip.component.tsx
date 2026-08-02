import { FC } from 'react'
import { Chip } from '@heroui/react'
import { cn } from '@heroui/styles'

import { tradingStatusLabel } from '@/entities/Auction'
import { AuctionListItemTrading, TradingStatus } from '@/openapi/Api'

export interface AuctionTradingStatusChipProps {
  status?: TradingStatus | AuctionListItemTrading['status_mobile']
}

export const AuctionTradingStatusChip: FC<AuctionTradingStatusChipProps> = ({ status }) => {
  if (!status || status === TradingStatus.Unknown || status === TradingStatus.NotParticipating) {
    return null
  }

  const label = tradingStatusLabel[status]

  if (!label) {
    return null
  }

  const chipClassName = cn('font-medium flex', {
    'bg-success-soft text-success-soft-foreground shadow-[0_0_12px_-2px_var(--success)]':
      status === TradingStatus.Leading,
    'bg-warning-soft text-warning-soft-foreground': status === TradingStatus.Losing,
    'bg-accent-soft text-accent-soft-foreground shadow-[0_0_12px_-2px_var(--accent)]': status === TradingStatus.Winner,
  })

  return (
    <Chip
      variant='soft'
      size='sm'
      className={chipClassName}
    >
      {label}
    </Chip>
  )
}
