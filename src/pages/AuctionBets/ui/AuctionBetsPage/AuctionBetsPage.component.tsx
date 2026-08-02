import { FC } from 'react'
import { Link, useParams } from '@tanstack/react-router'

import { RoutePath, to } from '@/shared/lib'

export const AuctionBetsPage: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionBets })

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
