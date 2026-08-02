import { FC } from 'react'
import { Link } from '@tanstack/react-router'

import { to } from '@/shared/lib'

export interface AuctionBetPageProps {
  auctionUuid: string
}

export const AuctionBetPage: FC<AuctionBetPageProps> = ({ auctionUuid }) => {
  return (
    <section className='space-y-4'>
      <Link
        {...to.auctionDetail(auctionUuid)}
        className='text-primary underline'
      >
        ← К аукциону
      </Link>

      <h1 className='text-2xl font-semibold'>Сделать ставку</h1>
      <p className='text-default-500'>UUID: {auctionUuid}</p>
      <p className='text-default-500'>Страница-заглушка. Здесь будет форма установки ставки.</p>
    </section>
  )
}
