import { FC } from 'react'

import { AuctionShowResponse } from '@/openapi/Api'

import { AuctionDetailCargoSection } from '../CargoSection'
import { AuctionDetailHero } from '../Hero'
import { AuctionDetailOrganizerSection } from '../OrganizerSection'
import { AuctionDetailPaymentSection } from '../PaymentSection'
import { AuctionDetailRouteSection } from '../RouteSection'
import { AuctionDetailTradingPanel } from '../TradingPanel'

export interface AuctionDetailContentProps {
  auctionUuid: string
  detail: AuctionShowResponse
}

export const AuctionDetailContent: FC<AuctionDetailContentProps> = ({ auctionUuid, detail }) => {
  return (
    <div className='space-y-6'>
      <AuctionDetailHero
        auctionUuid={auctionUuid}
        detail={detail}
      />

      <div className='grid gap-6 lg:grid-cols-3'>
        <div className='space-y-6 lg:col-span-2'>
          <AuctionDetailRouteSection detail={detail} />
          <AuctionDetailCargoSection detail={detail} />
          <AuctionDetailPaymentSection detail={detail} />
        </div>

        <div className='space-y-6'>
          <AuctionDetailTradingPanel detail={detail} />
          <AuctionDetailOrganizerSection detail={detail} />
        </div>
      </div>
    </div>
  )
}
