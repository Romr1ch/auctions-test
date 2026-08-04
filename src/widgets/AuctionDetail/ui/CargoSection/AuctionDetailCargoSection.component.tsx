import { FC } from 'react'
import { Card } from '@heroui/react'

import { AuctionDetailField, isAuctionCargoPriceHidden } from '@/entities/Auction'
import { AuctionShowResponse, Docs } from '@/openapi/Api'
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

const documentLabels: { key: keyof Docs; label: string }[] = [
  { key: 'tir', label: 'TIR' },
  { key: 'cmr', label: 'CMR' },
  { key: 't1', label: 'T1' },
  { key: 'med', label: 'Медкнижка' },
]

export const AuctionDetailCargoSection: FC<AuctionDetailCargoSectionProps> = ({ detail }) => {
  const { cargo } = detail
  const hideCargoPrice = isAuctionCargoPriceHidden(detail.trading)
  const car = cargo.car
  const cargoPrice = cargo.price != null && cargo.price !== '0' ? Number.parseFloat(cargo.price) : null

  const extraRequirements = [
    { label: 'Класс ADR', value: cargo.adr != null ? String(cargo.adr) : null },
    { label: 'Ремни', value: cargo.belts != null ? `${cargo.belts} шт` : null },
    { label: 'Коники', value: cargo.conics != null ? `${cargo.conics} шт` : null },
    { label: 'Сцепка', value: cargo.coupling != null ? formatBool(cargo.coupling) : null },
    { label: 'Низкорамник', value: cargo.low_loader != null ? formatBool(cargo.low_loader) : null },
    { label: 'Догруз', value: cargo.additional_load != null ? formatBool(cargo.additional_load) : null },
    { label: 'Тип контейнера', value: cargo.container_type ?? null },
    { label: 'Размер контейнера', value: cargo.container_size ?? null },
  ].filter((field): field is { label: string; value: string } => field.value !== null)

  const requiredDocuments = documentLabels
    .filter((document) => cargo.docs?.[document.key])
    .map((document) => document.label)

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

      {extraRequirements.length > 0 ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <p className='text-xs font-medium text-muted'>Дополнительные требования</p>
          <div className='mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {extraRequirements.map((field) => (
              <AuctionDetailField
                key={field.label}
                label={field.label}
                value={field.value}
              />
            ))}
          </div>
        </div>
      ) : null}

      {requiredDocuments.length > 0 ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <p className='text-xs font-medium text-muted'>Документы</p>
          <p className='mt-2 text-sm'>{requiredDocuments.join(', ')}</p>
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
