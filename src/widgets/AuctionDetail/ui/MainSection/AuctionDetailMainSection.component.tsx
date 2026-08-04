import { FC } from 'react'
import { Card } from '@heroui/react'

import { AuctionDetailField } from '@/entities/Auction'
import { AuctionShowResponse } from '@/openapi/Api'
import { formatDateTime } from '@/shared/lib'
import { SectionTitle } from '@/shared/ui'

export interface AuctionDetailMainSectionProps {
  detail: AuctionShowResponse
}

export const AuctionDetailMainSection: FC<AuctionDetailMainSectionProps> = ({ detail }) => {
  const { main, assembly } = detail
  const assemblyNum = assembly.num?.trim()

  return (
    <Card className='p-5'>
      <SectionTitle>О заявке</SectionTitle>

      <div className='mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        <AuctionDetailField
          label='Номер заявки'
          value={main.cargo_num ?? '—'}
        />
        <AuctionDetailField
          label='Дата заявки'
          value={formatDateTime(main.cargo_date)}
        />
        <AuctionDetailField
          label='Аукцион создан'
          value={formatDateTime(main.created_at)}
        />
        <AuctionDetailField
          label='Расстояние'
          value={detail.cargo.distance != null ? `${detail.cargo.distance} км` : '—'}
        />
        <AuctionDetailField
          label='Международная'
          value={detail.cargo.is_international ? 'Да' : 'Нет'}
        />
        <AuctionDetailField
          label='Сборный груз'
          value={assemblyNum ? `${assemblyNum}${assembly.date ? ` · ${formatDateTime(assembly.date)}` : ''}` : 'Нет'}
        />
      </div>
    </Card>
  )
}
