import { FC } from 'react'
import { Card } from '@heroui/react'
import { EyeOff } from 'lucide-react'

export const BetListHiddenState: FC = () => {
  return (
    <Card className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
      <div className='flex size-14 items-center justify-center rounded-full bg-surface-tertiary text-muted'>
        <EyeOff
          className='size-6'
          aria-hidden='true'
        />
      </div>
      <div>
        <p className='text-base font-semibold'>История ставок скрыта</p>
        <p className='mt-1 text-sm text-muted'>Организатор аукциона ограничил доступ к списку ставок.</p>
      </div>
    </Card>
  )
}
