import { FC } from 'react'
import { Card, Skeleton } from '@heroui/react'

export const AuctionCardSkeleton: FC = () => {
  return (
    <Card className='p-5'>
      <div className='flex items-center gap-2'>
        <Skeleton className='h-4 w-24 rounded-md' />
        <Skeleton className='h-5 w-20 rounded-full' />
        <Skeleton className='ml-auto h-5 w-24 rounded-full' />
      </div>
      <div className='mt-4 space-y-2'>
        <Skeleton className='h-6 w-3/4 rounded-md' />
        <Skeleton className='h-4 w-1/3 rounded-md' />
      </div>
      <div className='mt-4 grid grid-cols-3 gap-3 rounded-lg border border-border/70 p-3'>
        <Skeleton className='h-10 rounded-md' />
        <Skeleton className='h-10 rounded-md' />
        <Skeleton className='h-10 rounded-md' />
      </div>
      <div className='mt-4 rounded-lg bg-accent-soft/40 p-3'>
        <Skeleton className='h-4 w-24 rounded-md' />
        <Skeleton className='mt-2 h-7 w-40 rounded-md' />
      </div>
      <Skeleton className='mt-5 h-10 w-full rounded-3xl' />
    </Card>
  )
}
