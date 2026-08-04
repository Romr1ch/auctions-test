import { FC } from 'react'

import { AuctionShowResponse } from '@/openapi/Api'
import {
  AuctionDetailCargoSection,
  AuctionDetailHero,
  AuctionDetailMainSection,
  AuctionDetailOrganizerSection,
  AuctionDetailPaymentSection,
  AuctionDetailRouteSection,
  AuctionDetailTradingPanel,
} from '@/widgets/AuctionDetail'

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
          <AuctionDetailMainSection detail={detail} />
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
