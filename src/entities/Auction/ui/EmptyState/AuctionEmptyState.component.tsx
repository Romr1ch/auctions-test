import { FC } from 'react'
import { Button, Card } from '@heroui/react'
import { PackageSearch } from 'lucide-react'

export interface AuctionEmptyStateProps {
  onReset?: () => void
}

export const AuctionEmptyState: FC<AuctionEmptyStateProps> = ({ onReset }) => {
  return (
    <Card className='flex flex-col items-center justify-center gap-4 px-6 py-16 text-center'>
      <div className='flex size-14 items-center justify-center rounded-full bg-surface-tertiary text-muted'>
        <PackageSearch
          className='size-6'
          aria-hidden='true'
        />
      </div>
      <div>
        <p className='text-base font-semibold'>Аукционы не найдены</p>
        <p className='mt-1 text-sm text-muted'>Попробуйте изменить или сбросить параметры фильтрации.</p>
      </div>
      {onReset ? (
        <Button
          variant='outline'
          onPress={onReset}
        >
          Сбросить фильтры
        </Button>
      ) : null}
    </Card>
  )
}
