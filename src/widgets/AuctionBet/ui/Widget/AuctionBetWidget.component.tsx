import { FC } from 'react'
import { Card } from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { AuctionDetailPageShell } from '@/entities/Auction'
import { SetBetForm } from '@/features/Bet/SetBet'
import { to } from '@/shared/lib'
import { RouterButton, SectionTitle } from '@/shared/ui'

export interface AuctionBetWidgetProps {
  auctionUuid: string
}

export const AuctionBetWidget: FC<AuctionBetWidgetProps> = ({ auctionUuid }) => {
  return (
    <AuctionDetailPageShell
      auctionUuid={auctionUuid}
      mainClassName='max-w-2xl'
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
        const canSetBet = detail.trading.can_set_bet === true

        return (
          <div className='space-y-6'>
            <div>
              <SectionTitle>Сделать ставку</SectionTitle>
              <p className='mt-1 text-sm text-muted'>Укажите цену в соответствии с правилами торгов</p>
            </div>

            {canSetBet ? (
              <SetBetForm
                auctionUuid={auctionUuid}
                detail={detail}
              />
            ) : (
              <Card className='flex flex-col items-center gap-4 px-6 py-12 text-center'>
                <p className='text-base font-semibold'>Ставки недоступны</p>
                <p className='text-sm text-muted'>Для этого аукциона сейчас нельзя сделать или изменить ставку.</p>
                <RouterButton
                  {...to.auctionDetail(auctionUuid)}
                  variant='primary'
                >
                  Вернуться к аукциону
                </RouterButton>
              </Card>
            )}
          </div>
        )
      }}
    </AuctionDetailPageShell>
  )
}
