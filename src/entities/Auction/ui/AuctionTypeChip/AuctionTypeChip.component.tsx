import { FC } from 'react'
import { Chip } from '@heroui/react'

import { AuctionListItemMain, AuctionType } from '@/openapi/Api'

import { auctionTypeLabel } from '../../lib'

export interface AuctionTypeChipProps {
  type?: AuctionListItemMain['auc_type']
}

export const AuctionTypeChip: FC<AuctionTypeChipProps> = ({ type }) => {
  if (!type || type === 'Unknown') {
    return null
  }

  return (
    <Chip
      variant='soft'
      size='sm'
      className='border border-border/70 bg-transparent text-muted'
    >
      {auctionTypeLabel[type as Exclude<AuctionType, AuctionType.Unknown>]}
    </Chip>
  )
}
