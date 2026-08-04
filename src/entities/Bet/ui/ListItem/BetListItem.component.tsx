import { FC } from 'react'
import { cn } from '@heroui/styles'
import { Crown, XCircle } from 'lucide-react'

import { BetItem } from '@/openapi/Api'
import { formatDateTime, formatPriceRub } from '@/shared/lib'

export interface BetListItemProps {
  bet: BetItem
  hidePlace?: boolean
}

const formatOptionalPrice = (value?: number | null) => {
  return value != null ? formatPriceRub(value) : '—'
}

export const BetListItem: FC<BetListItemProps> = ({ bet, hidePlace = false }) => {
  const isRejected = Boolean(bet.is_rejected)
  const cancelReason = bet.cancel_reason?.trim()

  return (
    <article
      className={cn(
        'grid gap-4 border-b border-border/70 p-4 last:border-b-0 sm:grid-cols-[auto_1fr_auto]',
        isRejected && 'bg-danger-soft/20',
      )}
    >
      <div className='flex items-start gap-3 sm:flex-col sm:items-center sm:text-center'>
        {hidePlace ? null : (
          <span className='tnum inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-tertiary text-sm font-semibold'>
            {bet.place ?? '—'}
          </span>
        )}
        <div className='flex flex-wrap gap-1.5 sm:justify-center'>
          {bet.is_win ? (
            <span className='inline-flex items-center gap-1 rounded-md bg-success-soft px-2 py-0.5 text-xs font-medium text-success-soft-foreground'>
              <Crown
                className='size-3'
                aria-hidden='true'
              />
              Победитель
            </span>
          ) : null}
          {isRejected ? (
            <span className='inline-flex items-center gap-1 rounded-md bg-danger-soft px-2 py-0.5 text-xs font-medium text-danger-soft-foreground'>
              <XCircle
                className='size-3'
                aria-hidden='true'
              />
              Отменена
            </span>
          ) : null}
        </div>
      </div>

      <div className='min-w-0 space-y-1'>
        <p className='truncate font-medium'>{bet.organization_name?.trim() || '—'}</p>
        <p className='text-sm text-muted'>
          {bet.contact_name?.trim() || '—'}
          {bet.organization_inn ? ` · ИНН ${bet.organization_inn}` : ''}
        </p>
        <p className='text-xs text-muted'>{formatDateTime(bet.created_at)}</p>
        {isRejected ? <p className='text-sm text-danger'>Причина отмены: {cancelReason || 'не указана'}</p> : null}
      </div>

      <div className='space-y-1 sm:text-right'>
        <p className='tnum text-base font-semibold'>{formatOptionalPrice(bet.price_with_vat)}</p>
        <p className='tnum text-xs text-muted'>без НДС: {formatOptionalPrice(bet.price_no_vat)}</p>
        {bet.price_info?.payment_type ? <p className='text-xs text-muted'>{bet.price_info.payment_type}</p> : null}
      </div>
    </article>
  )
}
