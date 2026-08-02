import { FC } from 'react'
import { Outlet } from '@tanstack/react-router'

export const Layout: FC = () => {
  return (
    <div className='min-h-screen bg-background text-foreground'>
      <Outlet />
    </div>
  )
}
