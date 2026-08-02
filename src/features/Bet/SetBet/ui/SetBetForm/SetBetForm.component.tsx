import { FC } from 'react'
import { Button, Card, Input } from '@heroui/react'
import { Controller } from 'react-hook-form'

import { useSetBetForm } from '@/features/Bet/SetBet'
import { AuctionShowResponse, OperationType } from '@/openapi/Api'
import { formatPriceRub } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

interface HintProps {
  label: string
  value: string
}

const Hint: FC<HintProps> = ({ label, value }) => {
  return (
    <div>
      <p className='text-xs text-muted'>{label}</p>
      <p className='tnum mt-0.5 text-sm font-medium'>{value}</p>
    </div>
  )
}

export interface SetBetFormProps {
  auctionUuid: string
  detail: AuctionShowResponse
}

export const SetBetForm: FC<SetBetFormProps> = ({ auctionUuid, detail }) => {
  const { form, submit, isSubmitting } = useSetBetForm(auctionUuid, detail)
  const price = detail.trading.price
  const loadPoint = detail.routes.find((point) => point.op_type === OperationType.Loading) ?? detail.routes[0]
  const unloadPoint = detail.routes.find((point) => point.op_type === OperationType.Unloading) ?? detail.routes.at(-1)

  return (
    <form
      onSubmit={(event) => void submit(event)}
      className='space-y-6'
    >
      <Card className='p-5'>
        <SectionTitle>Лот</SectionTitle>
        <p className='mt-2 font-mono text-xs text-muted'>№ {detail.main.cargo_num ?? '—'}</p>
        <p className='mt-1 text-base font-semibold'>
          {loadPoint?.location?.city_name ?? '—'} → {unloadPoint?.location?.city_name ?? '—'}
        </p>
        <p className='mt-3 text-sm text-muted'>
          Текущая цена:{' '}
          <span className='tnum font-medium text-foreground'>
            {price?.current != null ? formatPriceRub(price.current) : '—'}
          </span>
        </p>
      </Card>
      <Card className='p-5'>
        <SectionTitle>Параметры ставки</SectionTitle>
        <div className='mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4'>
          <Hint
            label='Доступная цена'
            value={price?.available != null ? formatPriceRub(price.available) : '—'}
          />
          <Hint
            label='Минимум'
            value={price?.min != null ? formatPriceRub(price.min) : '—'}
          />
          <Hint
            label='Максимум'
            value={price?.max != null ? formatPriceRub(price.max) : '—'}
          />
          <Hint
            label='Шаг'
            value={price?.step != null ? formatPriceRub(price.step) : '—'}
          />
        </div>
        <div className='mt-5'>
          <Controller
            control={form.control}
            name='price'
            render={({ field, fieldState }) => (
              <div className='flex flex-col gap-2'>
                <label
                  htmlFor='set-bet-price'
                  className='text-sm font-medium'
                >
                  Ваша ставка, ₽
                </label>
                <Input
                  id='set-bet-price'
                  type='number'
                  inputMode='numeric'
                  placeholder='Введите цену'
                  aria-invalid={Boolean(fieldState.error)}
                  className={fieldState.error ? 'border-danger' : undefined}
                  value={Number.isFinite(field.value) ? field.value.toString() : ''}
                  onChange={(event) => {
                    const nextValue = event.target.value

                    field.onChange(nextValue === '' ? Number.NaN : Number(nextValue))
                  }}
                />
                {fieldState.error ? <p className='text-sm text-danger'>{fieldState.error.message}</p> : null}
              </div>
            )}
          />
        </div>
        <Button
          type='submit'
          variant='primary'
          className='mt-6 w-full font-medium sm:w-auto'
          isDisabled={isSubmitting}
        >
          {isSubmitting ? 'Отправка…' : 'Отправить ставку'}
        </Button>
      </Card>
    </form>
  )
}
