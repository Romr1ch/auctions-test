import { FC } from 'react'
import { Button, Card } from '@heroui/react'

import { errorResponseToMessage, isProblemDetail } from '@/shared/api'
import { to } from '@/shared/lib'
import { RouterButton } from '@/shared/ui'

export interface AuctionDetailQueryErrorProps {
  error: unknown
  onRetry: () => void
}

export const AuctionDetailQueryError: FC<AuctionDetailQueryErrorProps> = ({ error, onRetry }) => {
  const isNotFound = isProblemDetail(error) && error.code === 'resource_not_found'

  return (
    <Card className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
      <p className='text-base font-semibold'>{isNotFound ? 'Аукцион не найден' : 'Не удалось загрузить аукцион'}</p>
      <p className='text-sm text-muted'>
        {isProblemDetail(error) ? errorResponseToMessage(error) : 'Проверьте соединение и попробуйте снова.'}
      </p>
      {isNotFound ? (
        <RouterButton
          {...to.auctionList()}
          variant='primary'
        >
          Вернуться к списку
        </RouterButton>
      ) : (
        <Button
          variant='primary'
          onPress={onRetry}
        >
          Повторить
        </Button>
      )}
    </Card>
  )
}
