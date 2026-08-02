import { FC, useMemo } from 'react'
import { Button, Card, Pagination } from '@heroui/react'
import { useNavigate } from '@tanstack/react-router'

import { AuctionCard, AuctionCardSkeleton, AuctionEmptyState, useAuctionListQuery } from '@/entities/Auction'
import { AuctionListSearch, mapSearchToListRequest } from '@/features/Auction/FilterList'
import { compactAuctionListSearch, RoutePath } from '@/shared/lib'

import { AuctionListGridHeader } from './GridHeader'

export interface AuctionListGridProps {
  search: AuctionListSearch
  onResetFilters: () => void
}

export const AuctionListGrid: FC<AuctionListGridProps> = ({ search, onResetFilters }) => {
  const navigate = useNavigate({ from: RoutePath.auctionList })
  const request = useMemo(() => mapSearchToListRequest(search), [search])
  const list = useAuctionListQuery(request)

  const items = list.data?.data ?? []
  const meta = list.data?.meta
  const total = meta?.total ?? 0
  const currentPage = meta?.current_page ?? search.page
  const lastPage = meta?.last_page ?? 1

  const setQuickFilter = (quick: AuctionListSearch['quick']) => {
    void navigate({
      search: (prev) =>
        compactAuctionListSearch({
          ...prev,
          quick,
          page: 1,
        }),
    })
  }

  const setPage = (page: number) => {
    void navigate({
      search: (prev) =>
        compactAuctionListSearch({
          ...prev,
          page,
        }),
    })
  }

  const previousPage = () => {
    setPage(currentPage - 1)
  }

  const nextPage = () => {
    setPage(currentPage + 1)
  }

  const pageChange = (page: number) => () => {
    setPage(page)
  }

  const retry = () => {
    void list.refetch()
  }

  const showInitialLoading = list.isPending && !list.data
  const showErrorState = list.isError && !list.data && !list.isFetching

  if (showInitialLoading) {
    return (
      <section aria-label='Список аукционов'>
        <AuctionListGridHeader
          total={0}
          quick={search.quick}
          onQuickChange={setQuickFilter}
        />
        <div className='mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2'>
          {Array.from({ length: 4 }).map((_, index) => (
            <AuctionCardSkeleton key={index} />
          ))}
        </div>
      </section>
    )
  }

  if (showErrorState) {
    return (
      <Card className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
        <p className='text-base font-semibold'>Не удалось загрузить аукционы</p>
        <p className='text-sm text-muted'>Проверьте соединение и попробуйте снова.</p>
        <Button
          variant='primary'
          onPress={retry}
        >
          Повторить
        </Button>
      </Card>
    )
  }

  return (
    <section aria-label='Список аукционов'>
      <AuctionListGridHeader
        total={total}
        quick={search.quick}
        onQuickChange={setQuickFilter}
        isFetching={list.isFetching}
      />

      {items.length === 0 ? (
        <div className='mt-5'>
          <AuctionEmptyState onReset={onResetFilters} />
        </div>
      ) : (
        <div className='mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2'>
          {items.map((item) => (
            <AuctionCard
              key={item.main?.order_uid ?? item.main?.id}
              item={item}
            />
          ))}
        </div>
      )}

      {lastPage > 1 ? (
        <div className='mt-8 flex justify-center'>
          <Pagination className='flex items-center gap-1'>
            <Pagination.Content className='flex items-center gap-1'>
              <Pagination.Previous
                isDisabled={currentPage <= 1}
                onPress={previousPage}
              >
                Назад
              </Pagination.Previous>
              {Array.from({ length: lastPage }).map((_, index) => {
                const page = index + 1

                return (
                  <Pagination.Item key={page}>
                    <Pagination.Link
                      isActive={page === currentPage}
                      onPress={pageChange(page)}
                    >
                      {page}
                    </Pagination.Link>
                  </Pagination.Item>
                )
              })}
              <Pagination.Next
                isDisabled={currentPage >= lastPage}
                onPress={nextPage}
              >
                Вперёд
              </Pagination.Next>
            </Pagination.Content>
          </Pagination>
        </div>
      ) : null}
    </section>
  )
}
