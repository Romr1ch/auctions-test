import { FC } from 'react'
import { Button, Card } from '@heroui/react'
import { cn } from '@heroui/styles'
import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Boxes, CalendarDays, Check, MoveRight, Truck, Weight } from 'lucide-react'

import { auctionDetailQueryOptions, AuctionStatusChip, AuctionTradingStatusChip } from '@/entities/Auction'
import { AuctionListItem } from '@/openapi/Api'
import { formatPriceRub, formatRouteDates, to } from '@/shared/lib'

import { getAuctionCardAccentClass, getAuctionCardCta, getAuctionStepLabel } from '../../lib'
import { AuctionCardSpec } from '../AuctionCardSpec'
import { AuctionTypeChip } from '../AuctionTypeChip'

export interface AuctionCardProps {
  item: AuctionListItem
}

export const AuctionCard: FC<AuctionCardProps> = ({ item }) => {
  const queryClient = useQueryClient()
  const cta = getAuctionCardCta(item)
  const stepLabel = getAuctionStepLabel(item.main?.auc_type)

  const auctionUuid = item.main?.order_uid
  const currentPrice = item.trading?.price?.current
  const pricePerKm = item.main?.price_per_km
  const myBid = item.trading?.your?.last_bet

  const prefetchDetail = () => {
    if (!auctionUuid) {
      return
    }

    void queryClient.prefetchQuery(auctionDetailQueryOptions(auctionUuid))
  }

  const ctaLink = auctionUuid
    ? cta.href === 'bet'
      ? to.auctionBet(auctionUuid)
      : cta.href === 'bets'
        ? to.auctionBets(auctionUuid)
        : to.auctionDetail(auctionUuid)
    : null

  const cardClassName = cn(
    "group relative overflow-hidden p-5 transition-all duration-200 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:content-[''] hover:-translate-y-px hover:border-border-tertiary hover:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.6)]",
    getAuctionCardAccentClass(item.trading?.status_mobile),
  )

  return (
    <Card
      className={cardClassName}
      onMouseEnter={prefetchDetail}
    >
      <div className='flex flex-wrap items-center gap-2'>
        <span className='font-mono text-xs text-muted'>№ {item.main?.cargo_num ?? '—'}</span>
        <AuctionTypeChip type={item.main?.auc_type} />
        <div className='mr-auto'>
          <AuctionStatusChip status={item.trading?.status} />
        </div>
        <span>
          <AuctionTradingStatusChip status={item.trading?.status_mobile} />
        </span>
      </div>
      <div className='mt-4'>
        {auctionUuid ? (
          <Link
            {...to.auctionDetail(auctionUuid)}
            className='block'
          >
            <h3 className='flex items-center gap-2 text-lg font-semibold leading-tight text-pretty'>
              <span>{item.route?.load?.city ?? '—'}</span>
              <MoveRight
                className='size-4 shrink-0 text-accent'
                aria-hidden='true'
              />
              <span>{item.route?.unload?.city ?? '—'}</span>
            </h3>
          </Link>
        ) : (
          <h3 className='flex items-center gap-2 text-lg font-semibold leading-tight text-pretty'>
            <span>{item.route?.load?.city ?? '—'}</span>
            <MoveRight
              className='size-4 shrink-0 text-accent'
              aria-hidden='true'
            />
            <span>{item.route?.unload?.city ?? '—'}</span>
          </h3>
        )}
        <p className='mt-1 flex items-center gap-1.5 text-sm text-muted'>
          <CalendarDays
            className='size-4'
            aria-hidden='true'
          />
          <span>{formatRouteDates(item.route?.load?.date, item.route?.unload?.date)}</span>
        </p>
      </div>
      <div className='mt-4 grid grid-cols-3 gap-3 rounded-lg border border-border/70 p-3'>
        <AuctionCardSpec
          icon={
            <Weight
              className='size-4'
              aria-hidden='true'
            />
          }
          label='Вес'
          value={`${item.cargo?.weight ?? '—'} т`}
        />
        <AuctionCardSpec
          icon={
            <Boxes
              className='size-4'
              aria-hidden='true'
            />
          }
          label='Объём'
          value={`${item.cargo?.volume ?? '—'} м³`}
        />
        <AuctionCardSpec
          icon={
            <Truck
              className='size-4'
              aria-hidden='true'
            />
          }
          label='Кузов'
          value={item.cargo?.body_type ?? '—'}
        />
      </div>
      <p className='mt-2 text-sm text-muted text-pretty'>{item.cargo?.name ?? '—'}</p>
      <div className='mt-4 flex items-start justify-between gap-4 rounded-lg bg-accent-soft/60 p-3'>
        <div>
          <p className='text-[11px] font-medium uppercase tracking-wide text-muted'>Текущая цена</p>
          <p className='tnum mt-0.5 text-[28px] font-bold leading-none text-accent'>
            {currentPrice != null ? formatPriceRub(currentPrice) : '—'}
          </p>
          <p className='tnum mt-1.5 text-xs text-muted'>
            {pricePerKm != null ? `${pricePerKm} ₽/км` : '—'}
            {stepLabel ? ` · ${stepLabel}` : ''}
          </p>
        </div>
        <div className='shrink-0 text-right'>
          {myBid != null ? (
            <span className='tnum inline-flex items-center gap-1.5 rounded-md bg-surface-tertiary px-2.5 py-1.5 text-xs font-medium'>
              <Check
                className='size-3.5 text-success'
                aria-hidden='true'
              />
              Моя ставка: {formatPriceRub(myBid)}
            </span>
          ) : item.trading?.your?.bet ? (
            <span className='tnum inline-flex items-center gap-1.5 rounded-md bg-surface-tertiary px-2.5 py-1.5 text-xs font-medium'>
              <Check
                className='size-3.5 text-success'
                aria-hidden='true'
              />
              Моя ставка есть
            </span>
          ) : (
            <span className='text-xs text-muted'>Ставки нет</span>
          )}
        </div>
      </div>
      <div className='mt-5 flex grow items-end'>
        <div className='flex grow items-center gap-3'>
          {ctaLink && !cta.disabled ? (
            <Link
              {...ctaLink}
              className='w-full sm:w-auto'
            >
              <Button
                variant={cta.variant === 'primary' ? 'primary' : 'secondary'}
                className='w-full font-medium sm:w-auto'
              >
                {cta.label}
              </Button>
            </Link>
          ) : (
            <Button
              variant={cta.variant === 'primary' ? 'primary' : 'secondary'}
              isDisabled={cta.disabled || !ctaLink}
              className='w-full font-medium sm:w-auto'
            >
              {cta.label}
            </Button>
          )}
          {auctionUuid ? (
            <Link
              {...to.auctionDetail(auctionUuid)}
              className='ml-auto inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground'
            >
              Подробнее
              <ArrowRight
                className='size-3.5'
                aria-hidden='true'
              />
            </Link>
          ) : null}
        </div>
      </div>
    </Card>
  )
}
