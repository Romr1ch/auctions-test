import { FC } from 'react'
import { Button } from '@heroui/react'
import { cn } from '@heroui/styles'

export interface AuctionFilterListPanelActionsProps {
  onApply: () => void
  onReset: () => void
  className?: string
}

export const AuctionFilterListPanelActions: FC<AuctionFilterListPanelActionsProps> = ({
  onApply,
  onReset,
  className,
}) => {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Button
        variant='primary'
        className='w-full font-medium'
        onPress={onApply}
      >
        Применить
      </Button>
      <Button
        variant='ghost'
        className='w-full'
        onPress={onReset}
      >
        Сбросить
      </Button>
    </div>
  )
}
