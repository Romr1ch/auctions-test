import { FC } from 'react'
import { Card } from '@heroui/react'
import { Gavel } from 'lucide-react'

export const BetListEmptyState: FC = () => {
  return (
    <Card className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
      <div className='flex size-14 items-center justify-center rounded-full bg-surface-tertiary text-muted'>
        <Gavel
          className='size-6'
          aria-hidden='true'
        />
      </div>
      <div>
        <p className='text-base font-semibold'>Ставок пока нет</p>
        <p className='mt-1 text-sm text-muted'>Когда участники начнут торговаться, ставки появятся здесь.</p>
      </div>
    </Card>
  )
}
