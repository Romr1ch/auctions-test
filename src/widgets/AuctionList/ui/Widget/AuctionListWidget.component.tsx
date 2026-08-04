import { FC, useEffect, useState } from 'react'
import { useNavigate, useSearch } from '@tanstack/react-router'

import { useAuctionListStatsQuery } from '@/entities/Auction'
import {
  AuctionFilterListMobile,
  AuctionFilterListPanel,
  AuctionListSearch,
  countActiveFilters,
} from '@/features/Auction/FilterList'
import { compactAuctionListSearch, RoutePath } from '@/shared/lib'

import { AuctionListGrid } from '../Grid'
import { AuctionListHeader } from '../Header'
import { AuctionListStatsStrip } from './StatsStrip'

const emptyStats = { total: 0, leading: 0, losing: 0, available: 0 }

export const AuctionListWidget: FC = () => {
  const navigate = useNavigate({ from: RoutePath.auctionList })
  const search = useSearch({ from: RoutePath.auctionList })
  const [draft, setDraft] = useState<AuctionListSearch>(search)
  const stats = useAuctionListStatsQuery()

  useEffect(() => {
    setDraft(search)
  }, [search])

  const applyFilters = (nextSearch: AuctionListSearch) => {
    void navigate({
      search: compactAuctionListSearch({
        ...nextSearch,
        page: 1,
      }),
    })
  }

  const resetFilters = () => {
    void navigate({
      search: {},
    })
  }

  const applyDraft = () => {
    applyFilters({ ...draft, cargo_num: draft.cargo_num.trim(), quick: 'all' })
  }

  const applyCargoNumSearch = (cargoNum: string) => {
    applyFilters({ ...search, cargo_num: cargoNum, page: 1 })
  }

  return (
    <div className='min-h-dvh bg-background text-foreground'>
      <AuctionListHeader />
      <main className='mx-auto w-full max-w-7xl px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-16'>
        <AuctionListStatsStrip
          stats={stats.data ?? emptyStats}
          isLoading={stats.data === undefined && (stats.isPending || stats.isFetching)}
        />
        <div className='mt-6 flex items-center justify-between lg:hidden'>
          <h1 className='text-lg font-semibold tracking-tight'>Аукционы</h1>
        </div>
        <div className='mt-6 flex gap-8'>
          <aside className='hidden w-72 shrink-0 lg:block'>
            <div className='sticky top-24'>
              <AuctionFilterListPanel
                draft={draft}
                onDraftChange={setDraft}
                onCargoNumSearch={applyCargoNumSearch}
                onApply={applyDraft}
                onReset={resetFilters}
              />
            </div>
          </aside>
          <div className='min-w-0 flex-1'>
            <AuctionListGrid
              search={search}
              onResetFilters={resetFilters}
            />
          </div>
        </div>
      </main>
      <AuctionFilterListMobile
        activeCount={countActiveFilters(search)}
        draft={draft}
        onDraftChange={setDraft}
        onCargoNumSearch={applyCargoNumSearch}
        onApply={applyDraft}
        onReset={resetFilters}
      />
    </div>
  )
}
