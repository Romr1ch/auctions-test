import { FC } from 'react'
import { Button, Card } from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { AuctionDetailSkeleton, useAuctionDetailQuery } from '@/entities/Auction'
import { errorResponseToMessage, isProblemDetail } from '@/shared/api'
import { to } from '@/shared/lib'

import { AuctionDetailContent } from '../Content'

export interface AuctionDetailWidgetProps {
  auctionUuid: string
}

export const AuctionDetailWidget: FC<AuctionDetailWidgetProps> = ({ auctionUuid }) => {
  const detail = useAuctionDetailQuery(auctionUuid)

  const retry = () => {
    void detail.refetch()
  }

  const showInitialLoading = detail.isPending && !detail.data
  const showErrorState = detail.isError && !detail.data

  return (
    <div className='min-h-dvh bg-background text-foreground'>
      <header className='sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md'>
        <div className='mx-auto flex h-14 max-w-7xl items-center px-4 sm:px-6 lg:px-8'>
          <Link
            {...to.auctionList()}
            className='inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground'
          >
            <ArrowLeft
              className='size-4'
              aria-hidden='true'
            />
            К списку
          </Link>
        </div>
      </header>
      <main className='mx-auto w-full max-w-7xl px-4 py-6 pb-16 sm:px-6 lg:px-8'>
        {showInitialLoading ? <AuctionDetailSkeleton /> : null}

        {showErrorState ? (
          <Card className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
            <p className='text-base font-semibold'>
              {isProblemDetail(detail.error) && detail.error.code === 'resource_not_found'
                ? 'Аукцион не найден'
                : 'Не удалось загрузить аукцион'}
            </p>
            <p className='text-sm text-muted'>
              {isProblemDetail(detail.error)
                ? errorResponseToMessage(detail.error)
                : 'Проверьте соединение и попробуйте снова.'}
            </p>
            {detail.error && isProblemDetail(detail.error) && detail.error.code === 'resource_not_found' ? (
              <Link {...to.auctionList()}>
                <Button variant='primary'>Вернуться к списку</Button>
              </Link>
            ) : (
              <Button
                variant='primary'
                onPress={retry}
              >
                Повторить
              </Button>
            )}
          </Card>
        ) : null}
        {detail.data ? (
          <AuctionDetailContent
            auctionUuid={auctionUuid}
            detail={detail.data}
          />
        ) : null}
      </main>
    </div>
  )
}
