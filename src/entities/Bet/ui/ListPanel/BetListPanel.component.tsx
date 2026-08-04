import { FC } from 'react'
import { Card } from '@heroui/react'

import { BetListEmptyState, BetListItem, BetListQueryError, BetListSkeleton, useBetListQueryView } from '@/entities/Bet'

export interface BetListPanelProps {
  auctionUuid: string
  hidePlaces?: boolean
}

export const BetListPanel: FC<BetListPanelProps> = ({ auctionUuid, hidePlaces = false }) => {
  const { betsQuery, bets, stats, isEmpty, showInitialLoading, showErrorState, showEmptyFallback, retry } =
    useBetListQueryView(auctionUuid)

  if (showInitialLoading || showEmptyFallback) {
    return <BetListSkeleton />
  }

  if (showErrorState) {
    return (
      <BetListQueryError
        error={betsQuery.error}
        onRetry={retry}
      />
    )
  }

  if (isEmpty) {
    return <BetListEmptyState />
  }

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-2 gap-3 sm:max-w-md'>
        <Card className='p-4'>
          <p className='text-xs font-medium uppercase tracking-wide text-muted'>Участников</p>
          <p className='tnum mt-1 text-2xl font-bold'>{stats.participantsCount}</p>
        </Card>
        <Card className='p-4'>
          <p className='text-xs font-medium uppercase tracking-wide text-muted'>Ставок</p>
          <p className='tnum mt-1 text-2xl font-bold'>{stats.betsCount}</p>
        </Card>
      </div>
      <Card className='overflow-hidden p-0'>
        {bets.map((bet) => (
          <BetListItem
            key={bet.id ?? `${bet.subscriber_id}-${bet.created_at}`}
            bet={bet}
            hidePlace={hidePlaces}
          />
        ))}
      </Card>
    </div>
  )
}
