import { FC } from 'react'
import { Button, Card } from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { CalendarDays, MoveRight } from 'lucide-react'

import {
  AuctionStatusChip,
  AuctionTradingStatusChip,
  AuctionTypeChip,
  getAuctionStepLabel,
  getAuctionTradingCta,
  isAuctionBetsHistoryHidden,
} from '@/entities/Auction'
import { AuctionShowResponse, OperationType } from '@/openapi/Api'
import { formatPriceRub, formatRouteDates, to } from '@/shared/lib'

export interface AuctionDetailHeroProps {
  auctionUuid: string
  detail: AuctionShowResponse
}

export const AuctionDetailHero: FC<AuctionDetailHeroProps> = ({ auctionUuid, detail }) => {
  const loadPoint = detail.routes.find((point) => point.op_type === OperationType.Loading) ?? detail.routes[0]
  const unloadPoint = detail.routes.find((point) => point.op_type === OperationType.Unloading) ?? detail.routes.at(-1)
  const loadCity = loadPoint?.location?.city_name
  const unloadCity = unloadPoint?.location?.city_name
  const currentPrice = detail.trading.price?.current
  const pricePerKm = detail.trading.price?.price_per_km
  const stepLabel = getAuctionStepLabel(detail.main.auc_type)
  const cta = getAuctionTradingCta(detail.trading)
  const hideBetsHistory = isAuctionBetsHistoryHidden(detail)

  const ctaLink =
    cta.href === 'bet'
      ? to.auctionBet(auctionUuid)
      : cta.href === 'bets'
        ? to.auctionBets(auctionUuid)
        : to.auctionDetail(auctionUuid)
  const showBetsHistoryLink = !hideBetsHistory && cta.href !== 'bets'

  return (
    <Card className='p-6'>
      <div className='flex flex-wrap items-center gap-2'>
        <span className='font-mono text-xs text-muted'>№ {detail.main.cargo_num ?? '—'}</span>
        <AuctionTypeChip type={detail.main.auc_type} />
        <span className='mr-auto'>
          <AuctionStatusChip status={detail.trading.status} />
        </span>
        <AuctionTradingStatusChip status={detail.trading.status_mobile} />
      </div>
      <h1 className='mt-4 flex flex-wrap items-center gap-2 text-2xl font-semibold tracking-tight text-pretty'>
        <span>{loadCity ?? '—'}</span>
        <MoveRight
          className='size-5 shrink-0 text-accent'
          aria-hidden='true'
        />
        <span>{unloadCity ?? '—'}</span>
      </h1>
      <p className='mt-2 flex items-center gap-1.5 text-sm text-muted'>
        <CalendarDays
          className='size-4'
          aria-hidden='true'
        />
        <span>{formatRouteDates(loadPoint?.start_date, unloadPoint?.start_date)}</span>
        {detail.cargo.distance != null ? (
          <span>
            {' · '}
            <span className='tnum'>{detail.cargo.distance}</span> км
          </span>
        ) : null}
      </p>
      <div className='mt-6 flex flex-col gap-6 rounded-lg bg-accent-soft/60 p-4 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <p className='text-[11px] font-medium uppercase tracking-wide text-muted'>Текущая цена</p>
          <p className='tnum mt-0.5 text-3xl font-bold leading-none text-accent'>
            {currentPrice != null ? formatPriceRub(currentPrice) : '—'}
          </p>
          <p className='tnum mt-1.5 text-xs text-muted'>
            {pricePerKm != null ? `${pricePerKm} ₽/км` : '—'}
            {stepLabel ? ` · ${stepLabel}` : ''}
          </p>
        </div>
        <div className='flex flex-wrap gap-3'>
          {!cta.disabled ? (
            <Link {...ctaLink}>
              <Button
                variant={cta.variant === 'primary' ? 'primary' : 'secondary'}
                className='font-medium'
              >
                {cta.label}
              </Button>
            </Link>
          ) : (
            <Button
              variant={cta.variant === 'primary' ? 'primary' : 'secondary'}
              isDisabled
              className='font-medium'
            >
              {cta.label}
            </Button>
          )}
          {!showBetsHistoryLink ? null : (
            <Link {...to.auctionBets(auctionUuid)}>
              <Button
                variant='ghost'
                className='font-medium'
              >
                История ставок
              </Button>
            </Link>
          )}
        </div>
      </div>
    </Card>
  )
}
