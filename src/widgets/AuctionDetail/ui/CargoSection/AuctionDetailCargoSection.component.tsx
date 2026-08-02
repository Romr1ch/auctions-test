import { FC } from 'react'
import { Card } from '@heroui/react'

import { AuctionDetailField, isAuctionCargoPriceHidden } from '@/entities/Auction'
import { AuctionShowResponse } from '@/openapi/Api'
import { formatPriceRub } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

export interface AuctionDetailCargoSectionProps {
  detail: AuctionShowResponse
}

const formatBool = (value?: boolean | null) => {
  if (value == null) {
    return '—'
  }

  return value ? 'Да' : 'Нет'
}

export const AuctionDetailCargoSection: FC<AuctionDetailCargoSectionProps> = ({ detail }) => {
  const { cargo } = detail
  const hideCargoPrice = isAuctionCargoPriceHidden(detail.trading)
  const car = cargo.car
  const cargoPrice = cargo.price != null && cargo.price !== '0' ? Number.parseFloat(cargo.price) : null

  return (
    <Card className='p-5'>
      <SectionTitle>Груз и транспорт</SectionTitle>

      <div className='mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {!hideCargoPrice ? (
          <AuctionDetailField
            label='Цена груза'
            value={cargoPrice != null && !Number.isNaN(cargoPrice) ? formatPriceRub(cargoPrice) : '—'}
          />
        ) : (
          <AuctionDetailField
            label='Цена груза'
            value='Скрыта организатором'
          />
        )}
        <AuctionDetailField
          label='Кузов'
          value={cargo.body_type ?? '—'}
        />
        <AuctionDetailField
          label='Кол-во машин'
          value={cargo.truck_count ?? '—'}
        />
        <AuctionDetailField
          label='Международная'
          value={formatBool(cargo.is_international)}
        />
        <AuctionDetailField
          label='Контейнерная'
          value={formatBool(cargo.containered)}
        />
        {cargo.temp_from != null || cargo.temp_to != null ? (
          <AuctionDetailField
            label='Температура'
            value={`${cargo.temp_from ?? '—'} … ${cargo.temp_to ?? '—'} °C`}
          />
        ) : null}
      </div>

      {car ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <p className='text-xs font-medium text-muted'>Требования к ТС</p>
          <div className='mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            <AuctionDetailField
              label='Тип'
              value={car.type ?? '—'}
            />
            <AuctionDetailField
              label='Грузоподъёмность'
              value={car.weight != null ? `${car.weight} т` : '—'}
            />
            <AuctionDetailField
              label='Объём'
              value={car.volume != null ? `${car.volume} м³` : '—'}
            />
            {car.length != null ? (
              <AuctionDetailField
                label='Длина'
                value={`${car.length} м`}
              />
            ) : null}
            {car.width != null ? (
              <AuctionDetailField
                label='Ширина'
                value={`${car.width} м`}
              />
            ) : null}
            {car.height != null ? (
              <AuctionDetailField
                label='Высота'
                value={`${car.height} м`}
              />
            ) : null}
          </div>
        </div>
      ) : null}

      {cargo.loading_types ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <p className='text-xs font-medium text-muted'>Типы погрузки</p>
          <p className='mt-2 text-sm'>
            {[
              cargo.loading_types.side ? 'боковая' : null,
              cargo.loading_types.top ? 'верхняя' : null,
              cargo.loading_types.rear ? 'задняя' : null,
              cargo.loading_types.full ? 'полная' : null,
            ]
              .filter(Boolean)
              .join(', ') || '—'}
          </p>
        </div>
      ) : null}
    </Card>
  )
}
