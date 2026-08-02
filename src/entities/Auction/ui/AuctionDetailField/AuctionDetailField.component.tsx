import { FC, ReactNode } from 'react'

export interface AuctionDetailFieldProps {
  label: string
  value: ReactNode
  className?: string
}

export const AuctionDetailField: FC<AuctionDetailFieldProps> = ({ label, value, className }) => {
  return (
    <div className={className}>
      <p className='text-[11px] uppercase tracking-wide text-muted'>{label}</p>
      <p className='mt-1 text-sm font-medium text-pretty'>{value}</p>
    </div>
  )
}
