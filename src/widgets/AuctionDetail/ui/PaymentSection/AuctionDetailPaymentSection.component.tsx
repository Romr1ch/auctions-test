import { FC } from 'react'
import { Card } from '@heroui/react'

import { AuctionDetailField, currencyLabel, paymentDelayTypeLabel } from '@/entities/Auction'
import { AuctionShowResponse } from '@/openapi/Api'
import { SectionTitle } from '@/shared/ui'

export interface AuctionDetailPaymentSectionProps {
  detail: AuctionShowResponse
}

export const AuctionDetailPaymentSection: FC<AuctionDetailPaymentSectionProps> = ({ detail }) => {
  const { payment } = detail
  const delayTypeLabel = payment.delay_type ? paymentDelayTypeLabel[payment.delay_type] : null

  return (
    <Card className='p-5'>
      <SectionTitle>Оплата</SectionTitle>

      <div className='mt-4 grid gap-4 sm:grid-cols-2'>
        <AuctionDetailField
          label='Форма оплаты'
          value={payment.form ?? '—'}
        />
        <AuctionDetailField
          label='Условие'
          value={payment.condition ?? '—'}
        />
        <AuctionDetailField
          label='Отсрочка'
          value={payment.delay != null ? `${payment.delay} ${delayTypeLabel ?? ''}`.trim() : '—'}
        />
        <AuctionDetailField
          label='Предоплата'
          value={payment.prepay ?? '—'}
        />
        <AuctionDetailField
          label='Валюта'
          value={currencyLabel(payment.currency_code) ?? '—'}
        />
      </div>
    </Card>
  )
}
