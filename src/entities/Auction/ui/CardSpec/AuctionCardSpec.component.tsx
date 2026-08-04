import { FC, ReactNode } from 'react'

export interface AuctionCardSpecProps {
  icon: ReactNode
  label: string
  value: string
}

export const AuctionCardSpec: FC<AuctionCardSpecProps> = ({ icon, label, value }) => {
  return (
    <div>
      <div className='flex items-center gap-1.5 text-muted'>
        <span aria-hidden='true'>{icon}</span>
        <span className='text-[11px] uppercase tracking-wide'>{label}</span>
      </div>
      <p className='tnum mt-1 text-sm font-medium'>{value}</p>
    </div>
  )
}
