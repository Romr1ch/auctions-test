import { FC } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { AuctionDetailPageShell, isAuctionBetsHistoryHidden } from '@/entities/Auction'
import { BetListHiddenState, BetListPanel } from '@/entities/Bet'
import { to } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

export interface AuctionBetsWidgetProps {
  auctionUuid: string
}

export const AuctionBetsWidget: FC<AuctionBetsWidgetProps> = ({ auctionUuid }) => {
  return (
    <AuctionDetailPageShell
      auctionUuid={auctionUuid}
      mainClassName='max-w-4xl'
      backLink={
        <Link
          {...to.auctionDetail(auctionUuid)}
          className='inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground'
        >
          <ArrowLeft
            className='size-4'
            aria-hidden='true'
          />
          К аукциону
        </Link>
      }
    >
      {(detail) => {
        const hideHistory = isAuctionBetsHistoryHidden(detail)

        return (
          <div className='space-y-6'>
            <div>
              <SectionTitle>История ставок</SectionTitle>
              <p className='mt-1 font-mono text-xs text-muted'>№ {detail.main.cargo_num ?? '—'}</p>
            </div>
            {hideHistory ? (
              <BetListHiddenState />
            ) : (
              <BetListPanel
                auctionUuid={auctionUuid}
                hidePlaces={Boolean(detail.trading.hide_places)}
              />
            )}
          </div>
        )
      }}
    </AuctionDetailPageShell>
  )
}
