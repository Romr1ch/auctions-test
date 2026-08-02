import { FC, ReactNode } from 'react'

export interface SectionTitleProps {
  children: ReactNode
}

export const SectionTitle: FC<SectionTitleProps> = ({ children }) => {
  return <h3 className='text-[11px] font-semibold uppercase tracking-wide text-muted'>{children}</h3>
}
