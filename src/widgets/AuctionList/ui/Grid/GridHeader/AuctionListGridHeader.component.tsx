import { FC } from 'react'
import { Chip } from '@heroui/react'
import { cn } from '@heroui/styles'

import { AuctionListSearch } from '@/features/Auction/FilterList'

import { quickFilters } from '../../../lib'

export interface AuctionListGridHeaderProps {
  /** Не задан, пока не получен ни один ответ: показывать «Найдено 0 лотов» до загрузки нельзя. */
  total?: number
  quick: AuctionListSearch['quick']
  onQuickChange: (quick: AuctionListSearch['quick']) => void
  isFetching?: boolean
}

export const AuctionListGridHeader: FC<AuctionListGridHeaderProps> = ({ total, quick, onQuickChange, isFetching }) => {
  const quickChange = (quickFilter: AuctionListSearch['quick']) => () => {
    onQuickChange(quickFilter)
  }

  return (
    <>
      <div className='flex flex-wrap gap-2'>
        {quickFilters.map((filter) => {
          const isActive = quick === filter.id

          return (
            <button
              key={filter.id}
              type='button'
              onClick={quickChange(filter.id)}
              aria-pressed={isActive}
              className='outline-none'
            >
              <Chip
                variant='soft'
                size='md'
                className={cn(
                  isActive
                    ? 'bg-accent-soft text-accent-soft-foreground ring-1 ring-accent/40'
                    : 'border border-border/70 bg-transparent text-muted hover:text-foreground',
                )}
              >
                {filter.label}
              </Chip>
            </button>
          )
        })}
      </div>

      <div className='mt-5 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h2 className='text-2xl font-semibold tracking-tight text-balance'>Грузовые аукционы</h2>
          <p className='mt-1 text-sm text-muted'>
            {total == null ? (
              'Загружаем лоты…'
            ) : (
              <>
                Найдено <span className='tnum'>{total}</span> лотов
                {isFetching ? ' · обновление…' : ''}
              </>
            )}
          </p>
        </div>
      </div>
    </>
  )
}
