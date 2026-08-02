import { FC } from 'react'
import { Chip } from '@heroui/react'
import { Gavel } from 'lucide-react'

export const AuctionListHeader: FC = () => {
  return (
    <header className='sticky top-0 z-40 h-16 border-b border-border bg-background/80 backdrop-blur-md'>
      <div className='mx-auto flex h-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center gap-2.5'>
          <div className='flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground'>
            <Gavel
              className='size-4'
              aria-hidden='true'
            />
          </div>
          <span className='text-base font-semibold tracking-tight'>Аукционы</span>
        </div>

        <div className='ml-auto'>
          <Chip
            variant='soft'
            size='sm'
            className='text-muted'
          >
            MSW demo
          </Chip>
        </div>
      </div>
    </header>
  )
}
