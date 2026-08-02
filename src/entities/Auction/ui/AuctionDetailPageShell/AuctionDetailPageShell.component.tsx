import { FC, ReactNode } from 'react'
import { cn } from '@heroui/styles'

import { AuctionDetailQueryError, AuctionDetailSkeleton } from '@/entities/Auction'
import { AuctionShowResponse } from '@/openapi/Api'

import { useAuctionDetailQueryView } from '../../model'

export interface AuctionDetailPageShellProps {
  auctionUuid: string
  backLink: ReactNode
  mainClassName?: string
  children: (detail: AuctionShowResponse) => ReactNode
}

export const AuctionDetailPageShell: FC<AuctionDetailPageShellProps> = ({
  auctionUuid,
  backLink,
  mainClassName,
  children,
}) => {
  const { detail, retry, showInitialLoading, showErrorState, showEmptyFallback } =
    useAuctionDetailQueryView(auctionUuid)

  return (
    <div className='min-h-dvh bg-background text-foreground'>
      <header className='sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md'>
        <div className='mx-auto flex h-14 max-w-7xl items-center px-4 sm:px-6 lg:px-8'>{backLink}</div>
      </header>
      <main className={cn('mx-auto w-full px-4 py-6 pb-16 sm:px-6 lg:px-8', mainClassName ?? 'max-w-7xl')}>
        {showInitialLoading ? <AuctionDetailSkeleton /> : null}
        {showErrorState ? (
          <AuctionDetailQueryError
            error={detail.error}
            onRetry={retry}
          />
        ) : null}
        {showEmptyFallback ? <AuctionDetailSkeleton /> : null}
        {detail.data ? children(detail.data) : null}
      </main>
    </div>
  )
}
