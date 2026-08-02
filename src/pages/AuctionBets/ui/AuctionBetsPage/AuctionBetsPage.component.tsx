import { FC } from 'react'
import { Link } from '@tanstack/react-router'

import { to } from '@/shared/lib'

export interface AuctionBetsPageProps {
  auctionUuid: string
}

export const AuctionBetsPage: FC<AuctionBetsPageProps> = ({ auctionUuid }) => {
  return (
    <section className='space-y-4'>
      <Link
        {...to.auctionDetail(auctionUuid)}
        className='text-primary underline'
      >
        ← К аукциону
      </Link>

      <h1 className='text-2xl font-semibold'>История ставок</h1>
      <p className='text-default-500'>UUID: {auctionUuid}</p>
      <p className='text-default-500'>Страница-заглушка. Здесь будет таблица ставок.</p>
    </section>
  )
}
