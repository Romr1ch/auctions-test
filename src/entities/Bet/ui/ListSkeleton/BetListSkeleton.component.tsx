import { FC } from 'react'
import { Card, Skeleton } from '@heroui/react'

export const BetListSkeleton: FC = () => {
  return (
    <div className='space-y-4'>
      <Skeleton className='h-16 w-full rounded-lg' />
      <Card className='divide-y divide-border/70 p-0'>
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className='space-y-3 p-4'
          >
            <Skeleton className='h-4 w-1/3 rounded-md' />
            <Skeleton className='h-4 w-1/2 rounded-md' />
            <Skeleton className='h-4 w-2/3 rounded-md' />
          </div>
        ))}
      </Card>
    </div>
  )
}
