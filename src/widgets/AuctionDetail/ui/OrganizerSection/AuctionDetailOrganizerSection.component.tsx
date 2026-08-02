import { FC } from 'react'
import { Card } from '@heroui/react'

import { AuctionDetailField, isAuctionAddressHidden } from '@/entities/Auction'
import { AuctionShowResponse } from '@/openapi/Api'
import { SectionTitle } from '@/shared/ui'

export interface AuctionDetailOrganizerSectionProps {
  detail: AuctionShowResponse
}

export const AuctionDetailOrganizerSection: FC<AuctionDetailOrganizerSectionProps> = ({ detail }) => {
  const { organizer, contacts } = detail
  const hideContacts = isAuctionAddressHidden(detail.trading)
  const visibleContacts = hideContacts ? [] : contacts

  return (
    <Card className='p-5'>
      <SectionTitle>Организатор</SectionTitle>

      <div className='mt-4 grid gap-4'>
        <AuctionDetailField
          label='Организация'
          value={organizer.organization_name ?? '—'}
        />
        <AuctionDetailField
          label='ИНН / КПП'
          value={[organizer.organization_inn, organizer.organization_kpp].filter(Boolean).join(' / ') || '—'}
        />
        <AuctionDetailField
          label='Код подписчика'
          value={organizer.subscriber_code ?? '—'}
        />
      </div>

      {visibleContacts.length > 0 ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <SectionTitle>Контакты</SectionTitle>
          <div className='mt-3 space-y-3'>
            {visibleContacts.map((contact) => (
              <div
                key={contact.uid ?? `${contact.name}-${contact.phone}`}
                className='rounded-lg border border-border/70 p-3'
              >
                <p className='text-sm font-medium'>{contact.name ?? '—'}</p>
                {contact.phone ? <p className='tnum mt-1 text-sm text-muted'>{contact.phone}</p> : null}
                {contact.email ? <p className='mt-1 text-sm text-muted'>{contact.email}</p> : null}
              </div>
            ))}
          </div>
        </div>
      ) : hideContacts ? (
        <p className='mt-4 text-sm text-muted'>Контакты скрыты организатором</p>
      ) : null}

      {detail.admitted_organizations.length > 0 ? (
        <div className='mt-4 border-t border-border/70 pt-4'>
          <SectionTitle>Допущены к торгам</SectionTitle>
          <ul className='mt-3 space-y-2'>
            {detail.admitted_organizations.map((org) => (
              <li
                key={org.id ?? org.inn}
                className='text-sm'
              >
                <span className='font-medium'>{org.name ?? org.full_name ?? '—'}</span>
                {org.inn ? <span className='tnum text-muted'> · ИНН {org.inn}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Card>
  )
}
