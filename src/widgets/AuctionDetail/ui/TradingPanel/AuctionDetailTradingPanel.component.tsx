import { FC } from 'react'
import { Card } from '@heroui/react'
import { Check } from 'lucide-react'

import { AuctionDetailField, bidMeasurementTypeLabel } from '@/entities/Auction'
import { AuctionShowResponse } from '@/openapi/Api'
import { formatDateTime, formatPriceRub } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

export interface AuctionDetailTradingPanelProps {
  detail: AuctionShowResponse
}

const formatOptionalPrice = (value?: number | null) => {
  return value != null ? formatPriceRub(value) : '—'
}

export const AuctionDetailTradingPanel: FC<AuctionDetailTradingPanelProps> = ({ detail }) => {
  const { trading } = detail
  const price = trading.price
  const settings = trading.settings
  const measurementLabel = trading.bid_measurement_type ? bidMeasurementTypeLabel[trading.bid_measurement_type] : null

  return (
    <Card className='p-5'>
      <SectionTitle>Торги</SectionTitle>
      <div className='mt-4 grid gap-4 sm:grid-cols-2'>
        <AuctionDetailField
          label='Доступная цена'
          value={formatOptionalPrice(price?.available)}
        />
        <AuctionDetailField
          label='Стартовая цена'
          value={formatOptionalPrice(price?.start)}
        />
        <AuctionDetailField
          label='Минимум'
          value={formatOptionalPrice(price?.min)}
        />
        <AuctionDetailField
          label='Максимум'
          value={formatOptionalPrice(price?.max)}
        />
        <AuctionDetailField
          label='Шаг ставки'
          value={formatOptionalPrice(price?.step)}
        />
        <AuctionDetailField
          label='Единица'
          value={measurementLabel ?? '—'}
        />
        <AuctionDetailField
          label='Начало торгов'
          value={formatDateTime(trading.start_time)}
        />
        <AuctionDetailField
          label='Окончание торгов'
          value={formatDateTime(trading.stop_time)}
        />
        {trading.allow_counter_bets != null ? (
          <AuctionDetailField
            label='Встречные ставки'
            value={trading.allow_counter_bets ? 'Разрешены' : 'Запрещены'}
          />
        ) : null}
      </div>
      {trading.can_set_bet === false ? (
        <p className='mt-4 rounded-lg border border-border/70 bg-surface-tertiary px-3 py-2 text-sm text-muted'>
          Ставки сейчас недоступны
        </p>
      ) : null}
      {settings ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <p className='text-xs font-medium text-muted'>Параметры</p>
          <div className='mt-3 grid gap-3 sm:grid-cols-2'>
            {settings.prolong_after_bet != null ? (
              <AuctionDetailField
                label='Продление после ставки'
                value={`${settings.prolong_after_bet} мин`}
              />
            ) : null}
            {settings.transmission_time_in != null ? (
              <AuctionDetailField
                label='Время на передачу'
                value={`${settings.transmission_time_in} ч`}
              />
            ) : null}
          </div>
        </div>
      ) : null}
      <div className='mt-4 border-t border-border/70 pt-4'>
        <SectionTitle>Ваша ставка</SectionTitle>
        <div className='mt-3'>
          {trading.your?.bet ? (
            <span className='tnum inline-flex items-center gap-1.5 rounded-md bg-surface-tertiary px-2.5 py-1.5 text-sm font-medium'>
              <Check
                className='size-3.5 text-success'
                aria-hidden='true'
              />
              {trading.your.last_bet != null
                ? `Моя ставка: ${formatPriceRub(trading.your.last_bet)}`
                : 'Ставка сделана'}
            </span>
          ) : (
            <p className='text-sm text-muted'>Вы ещё не участвовали в торгах</p>
          )}
          {trading.your?.win ? <p className='mt-2 text-sm font-medium text-accent'>Вы победитель аукциона</p> : null}
        </div>
      </div>
    </Card>
  )
}
