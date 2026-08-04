import { FC } from 'react'
import { Button, Card } from '@heroui/react'

import { errorResponseToMessage, getApiErrorBody } from '@/shared/api'

export interface BetListQueryErrorProps {
  error: unknown
  onRetry: () => void
}

export const BetListQueryError: FC<BetListQueryErrorProps> = ({ error, onRetry }) => {
  const problem = getApiErrorBody(error)

  return (
    <Card className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
      <p className='text-base font-semibold'>Не удалось загрузить ставки</p>
      <p className='text-sm text-muted'>
        {problem ? errorResponseToMessage(problem) : 'Проверьте соединение и попробуйте снова.'}
      </p>
      <Button
        variant='primary'
        onPress={onRetry}
      >
        Повторить
      </Button>
    </Card>
  )
}
