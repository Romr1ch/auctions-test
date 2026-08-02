import { FC } from 'react'
import { Link } from '@tanstack/react-router'

import { to } from '@/shared/lib'

export interface AuctionDetailPageProps {
  auctionUuid: string
}

export const AuctionDetailPage: FC<AuctionDetailPageProps> = ({ auctionUuid }) => {
  return (
    <section className='space-y-4'>
      <Link
        {...to.auctionList()}
        className='text-primary underline'
      >
        ← К списку
      </Link>

      <h1 className='text-2xl font-semibold'>Детальная страница аукциона</h1>
      <p className='text-default-500'>UUID: {auctionUuid}</p>

      <div className='flex flex-wrap gap-4'>
        <Link
          {...to.auctionBets(auctionUuid)}
          className='text-primary underline'
        >
          История ставок
        </Link>
        <Link
          {...to.auctionBet(auctionUuid)}
          className='text-primary underline'
        >
          Сделать ставку
        </Link>
      </div>
    </section>
  )
}
