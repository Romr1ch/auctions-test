import { FC, ReactNode, useMemo } from 'react'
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

const gridClassName = 'mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2'

export const AuctionListGrid: FC<AuctionListGridProps> = ({ search, onResetFilters }) => {
  const navigate = useNavigate({ from: RoutePath.auctionList })
  const request = useMemo(() => mapSearchToListRequest(search), [search])
  const list = useAuctionListQuery(request)

  const meta = list.data?.meta
  const items = list.data?.data ?? []
  const lastPage = meta?.last_page ?? 1
  const pageSize = meta?.per_page ?? request.per_page ?? items.length

  /**
   * Пока грузится ещё не закешированная страница, в data лежат карточки предыдущей — показывать их нельзя,
   * иначе переключение выглядит так, будто ничего не произошло. Мета при этом остаётся от предыдущего ответа,
   * поэтому хедер и пагинация не скачут.
   */
  const isPageLoading = list.isPending || list.isPlaceholderData
  const currentPage = isPageLoading ? search.page : (meta?.current_page ?? search.page)
  const showErrorState = list.isError && !list.data && !list.isFetching
  /** Данные в кэше есть, но последнее обновление упало: молча показывать устаревший список нельзя. */
  const showStaleWarning = list.isError && Boolean(list.data) && !list.isFetching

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

  let content: ReactNode

  if (isPageLoading) {
    content = (
      <div className={gridClassName}>
        {Array.from({ length: pageSize }).map((_, index) => (
          <AuctionCardSkeleton key={index} />
        ))}
      </div>
    )
  } else if (items.length === 0) {
    content = (
      <div className='mt-5'>
        <AuctionEmptyState onReset={onResetFilters} />
      </div>
    )
  } else {
    content = (
      <div className={gridClassName}>
        {items.map((item) => (
          <AuctionCard
            key={item.main?.order_uid ?? item.main?.id}
            item={item}
          />
        ))}
      </div>
    )
  }

  return (
    <section aria-label='Список аукционов'>
      <AuctionListGridHeader
        total={meta?.total}
        quick={search.quick}
        onQuickChange={setQuickFilter}
        isFetching={list.isFetching}
      />

      {showStaleWarning ? (
        <Card className='mt-5 flex flex-col gap-3 border-warning/50 p-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='text-sm font-medium'>Не удалось обновить список</p>
            <p className='mt-1 text-sm text-muted'>Показаны данные из кэша — они могли устареть.</p>
          </div>
          <Button
            variant='outline'
            onPress={retry}
          >
            Обновить
          </Button>
        </Card>
      ) : null}

      {content}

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
