import { FC, useMemo } from 'react'
import { Card } from '@heroui/react'
import { cn } from '@heroui/styles'
import { MapPin } from 'lucide-react'

import {
  AuctionDetailField,
  isAuctionAddressHidden,
  operationTypeLabel,
  sortAuctionRoutePoints,
} from '@/entities/Auction'
import { AuctionShowResponse, OperationType } from '@/openapi/Api'
import { formatDateTime } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

export interface AuctionDetailRouteSectionProps {
  detail: AuctionShowResponse
}

export const AuctionDetailRouteSection: FC<AuctionDetailRouteSectionProps> = ({ detail }) => {
  const hideAddress = isAuctionAddressHidden(detail.trading)
  const routes = useMemo(() => sortAuctionRoutePoints(detail.routes), [detail.routes])

  return (
    <Card className='p-5'>
      <SectionTitle>Маршрут</SectionTitle>
      <div className='mt-4 space-y-4'>
        {routes.map((point, index) => {
          const opLabel = point.op_type ? operationTypeLabel[point.op_type] : 'Точка'
          const isLoading = point.op_type === OperationType.Loading

          return (
            <div
              key={`${point.row_num ?? index}-${point.op_type}`}
              className='relative rounded-lg border border-border/70 p-4 pl-10'
            >
              <span
                className={cn('absolute top-4 left-3 size-2.5 rounded-full', {
                  'bg-success': isLoading,
                  'bg-accent': !isLoading,
                })}
                aria-hidden='true'
              />
              <div className='flex flex-wrap items-start justify-between gap-2'>
                <div>
                  <p className='text-xs font-medium uppercase tracking-wide text-muted'>{opLabel}</p>
                  <p className='mt-1 text-base font-semibold'>{point.location?.city_name ?? '—'}</p>
                  {!hideAddress && point.location?.loading_address ? (
                    <p className='mt-1 flex items-start gap-1.5 text-sm text-muted'>
                      <MapPin
                        className='mt-0.5 size-3.5 shrink-0'
                        aria-hidden='true'
                      />
                      <span>{point.location.loading_address}</span>
                    </p>
                  ) : hideAddress ? (
                    <p className='mt-1 text-sm text-muted'>Адрес скрыт организатором</p>
                  ) : null}
                </div>
                <p className='text-sm text-muted'>{formatDateTime(point.start_date)}</p>
              </div>
              <div className='mt-3 grid gap-3 sm:grid-cols-2'>
                {point.cargo?.name ? (
                  <AuctionDetailField
                    label='Груз'
                    value={point.cargo.name}
                  />
                ) : null}
                {point.cargo?.weight ? (
                  <AuctionDetailField
                    label='Вес'
                    value={`${point.cargo.weight} т`}
                  />
                ) : null}
                {point.contractor ? (
                  <AuctionDetailField
                    label='Контрагент'
                    value={point.contractor}
                  />
                ) : null}
                {!hideAddress && point.contact?.name ? (
                  <AuctionDetailField
                    label='Контакт'
                    value={
                      <>
                        {point.contact.name}
                        {point.contact.phone ? (
                          <span className='block tnum text-muted'>{point.contact.phone}</span>
                        ) : null}
                      </>
                    }
                  />
                ) : null}
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
