import { FC, useMemo } from 'react'
import { Card, Skeleton } from '@heroui/react'
import { cn } from '@heroui/styles'

import { AuctionListStats } from '@/entities/Auction'

export interface StatsStripProps {
  stats: AuctionListStats
  isLoading?: boolean
}

type AuctionListStatsStripDot = 'success' | 'warning'

interface AuctionListStatsStripItem {
  label: string
  value: number
  dot?: AuctionListStatsStripDot
}

export const AuctionListStatsStrip: FC<StatsStripProps> = ({ stats, isLoading = false }) => {
  const items = useMemo<AuctionListStatsStripItem[]>(
    () => [
      { label: 'Активных лотов', value: stats.total },
      { label: 'Лидируете', value: stats.leading, dot: 'success' },
      { label: 'Перебиты', value: stats.losing, dot: 'warning' },
      { label: 'Доступно для ставки', value: stats.available },
    ],

    [stats.total, stats.leading, stats.losing, stats.available],
  )

  return (
    <div className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
      {items.map((item) => (
        <Card
          key={item.label}
          className='p-4'
        >
          {isLoading ? (
            <Skeleton className='h-6 w-10 rounded-md' />
          ) : (
            <p className='tnum text-2xl font-semibold leading-none'>{item.value}</p>
          )}
          <p className='mt-2 flex items-center gap-1.5 text-xs text-muted'>
            {item.dot ? (
              <span
                className={cn('size-1.5 rounded-full', item.dot === 'success' ? 'bg-success' : 'bg-warning')}
                aria-hidden='true'
              />
            ) : null}
            {item.label}
          </p>
        </Card>
      ))}
    </div>
  )
}
