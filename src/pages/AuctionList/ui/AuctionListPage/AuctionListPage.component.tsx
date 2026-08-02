import { FC } from 'react'
import { Link } from '@tanstack/react-router'

import { to } from '@/shared/lib'

const EXAMPLE_AUCTION_UUID = '550e8400-e29b-41d4-a716-446655440001'

export const AuctionListPage: FC = () => {
  return (
    <section className='space-y-4'>
      <h1 className='text-2xl font-semibold'>Список аукционов</h1>
      <p className='text-default-500'>Страница-заглушка. Здесь будет список с фильтрами и пагинацией.</p>
      <Link
        {...to.auctionDetail(EXAMPLE_AUCTION_UUID)}
        className='text-primary underline'
      >
        Перейти к примеру детальной страницы
      </Link>
    </section>
  )
}
