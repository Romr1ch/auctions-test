import { FC, useEffect } from 'react'
import { Drawer, useOverlayState } from '@heroui/react'
import { SlidersHorizontal, X } from 'lucide-react'

import { AuctionListSearch } from '../../model'
import { AuctionFilterListPanel } from '../Panel'
import { AuctionFilterListPanelActions } from '../PanelActions'

export interface AuctionFilterListMobileProps {
  activeCount: number
  draft: AuctionListSearch
  onDraftChange: (draft: AuctionListSearch) => void
  onCargoNumSearch: (cargoNum: string) => void
  onApply: () => void
  onReset: () => void
}

const desktopMediaQuery = '(min-width: 1024px)'

export const AuctionFilterListMobile: FC<AuctionFilterListMobileProps> = ({
  activeCount,
  draft,
  onDraftChange,
  onCargoNumSearch,
  onApply,
  onReset,
}) => {
  const drawerState = useOverlayState()

  // TODO: Стоило бы использовать другой подход для закрытия ящика фильтров, но пока так.
  useEffect(() => {
    const mediaQuery = window.matchMedia(desktopMediaQuery)

    const viewportChange = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) {
        drawerState.close()
      }
    }

    viewportChange(mediaQuery)

    mediaQuery.addEventListener('change', viewportChange)

    return () => {
      mediaQuery.removeEventListener('change', viewportChange)
    }
  }, [drawerState.close])

  const applyFilters = () => {
    onApply()
    drawerState.close()
  }

  const resetFilters = () => {
    onReset()
    drawerState.close()
  }

  return (
    <div className='fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur-md lg:hidden'>
      <Drawer state={drawerState}>
        <Drawer.Trigger className='inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-accent-foreground'>
          <SlidersHorizontal
            className='size-4'
            aria-hidden='true'
          />
          Фильтры ({activeCount})
        </Drawer.Trigger>
        <Drawer.Backdrop>
          <Drawer.Content
            placement='bottom'
            className='h-dvh max-h-dvh'
          >
            <Drawer.Dialog className='flex h-full min-h-0 flex-col'>
              <Drawer.Handle />
              <Drawer.Header className='flex shrink-0 items-center justify-between px-4 pt-2'>
                <Drawer.Heading className='text-base font-semibold'>Фильтры</Drawer.Heading>
                <Drawer.CloseTrigger
                  aria-label='Закрыть'
                  className='inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-tertiary hover:text-foreground'
                >
                  <X
                    className='size-4'
                    aria-hidden='true'
                  />
                </Drawer.CloseTrigger>
              </Drawer.Header>
              <Drawer.Body className='min-h-0 flex-1 overflow-y-auto px-4 pb-4'>
                <AuctionFilterListPanel
                  draft={draft}
                  onDraftChange={onDraftChange}
                  onCargoNumSearch={onCargoNumSearch}
                  onApply={applyFilters}
                  onReset={resetFilters}
                  showActions={false}
                />
              </Drawer.Body>
              <Drawer.Footer className='shrink-0 pb-0 pt-5 border-t border-border bg-transparent'>
                <AuctionFilterListPanelActions
                  className='grow'
                  onApply={applyFilters}
                  onReset={resetFilters}
                />
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </div>
  )
}
