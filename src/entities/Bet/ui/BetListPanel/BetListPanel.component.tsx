import { FC, useEffect } from 'react'
import { Card } from '@heroui/react'

import { BetListEmptyState, BetListQueryError, BetListSkeleton } from '@/entities/Bet'

import { getBetListStats, getBetQueryViewState } from '../../lib'
import { useBetListQuery } from '../../model'
import { BetListItem } from '../BetListItem'

export interface BetListPanelProps {
  auctionUuid: string
}

export const BetListPanel: FC<BetListPanelProps> = ({ auctionUuid }) => {
  const betsQuery = useBetListQuery(auctionUuid, true)
  const { bets, showInitialLoading, showErrorState, showEmptyFallback } = getBetQueryViewState(betsQuery)
  const stats = getBetListStats(bets)

  useEffect(() => {
    if (showEmptyFallback) {
      void betsQuery.refetch()
    }
  }, [showEmptyFallback, betsQuery.refetch])

  const retry = () => {
    void betsQuery.refetch()
  }

  if (showInitialLoading) {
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

  if (showEmptyFallback) {
    return <BetListSkeleton />
  }

  if (bets.length === 0) {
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
          />
        ))}
      </Card>
    </div>
  )
}
