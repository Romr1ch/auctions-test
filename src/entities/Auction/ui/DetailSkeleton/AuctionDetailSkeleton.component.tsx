import { FC } from 'react'
import { Card, Skeleton } from '@heroui/react'

export const AuctionDetailSkeleton: FC = () => {
  return (
    <div className='space-y-6'>
      <Skeleton className='h-4 w-24 rounded-md' />
      <div className='flex flex-wrap gap-2'>
        <Skeleton className='h-5 w-28 rounded-full' />
        <Skeleton className='h-5 w-20 rounded-full' />
        <Skeleton className='h-5 w-24 rounded-full' />
      </div>
      <Card className='p-6'>
        <Skeleton className='h-8 w-2/3 rounded-md' />
        <Skeleton className='mt-3 h-4 w-1/3 rounded-md' />
        <Skeleton className='mt-6 h-10 w-48 rounded-md' />
      </Card>
      <div className='grid gap-6 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-2'>
          <Card className='p-5'>
            <Skeleton className='h-4 w-20 rounded-md' />
            <div className='mt-4 space-y-4'>
              <Skeleton className='h-16 w-full rounded-lg' />
              <Skeleton className='h-16 w-full rounded-lg' />
            </div>
          </Card>
          <Card className='p-5'>
            <Skeleton className='h-4 w-16 rounded-md' />
            <div className='mt-4 grid grid-cols-2 gap-4'>
              <Skeleton className='h-10 rounded-md' />
              <Skeleton className='h-10 rounded-md' />
              <Skeleton className='h-10 rounded-md' />
              <Skeleton className='h-10 rounded-md' />
            </div>
          </Card>
        </div>
        <div className='space-y-6'>
          <Card className='p-5'>
            <Skeleton className='h-4 w-16 rounded-md' />
            <Skeleton className='mt-4 h-24 w-full rounded-lg' />
          </Card>
          <Card className='p-5'>
            <Skeleton className='h-4 w-24 rounded-md' />
            <Skeleton className='mt-4 h-20 w-full rounded-lg' />
          </Card>
        </div>
      </div>
    </div>
  )
}
