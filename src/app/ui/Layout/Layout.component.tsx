import { FC } from 'react'
import { Link, Outlet } from '@tanstack/react-router'

import { to } from '@/shared/lib'

export const Layout: FC = () => {
  return (
    <div className='min-h-screen bg-background text-foreground'>
      <header className='border-b border-default px-4 py-3'>
        <Link
          {...to.auctionList()}
          className='text-lg font-semibold'
        >
          Аукционы
        </Link>
      </header>

      <main className='mx-auto max-w-6xl px-4 py-6'>
        <Outlet />
      </main>
    </div>
  )
}
