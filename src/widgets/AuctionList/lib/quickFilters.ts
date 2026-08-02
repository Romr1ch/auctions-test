import { AuctionListSearch } from '@/features/Auction/FilterList'

export interface QuickFilterItem {
  id: AuctionListSearch['quick']
  label: string
}

export const quickFilters: QuickFilterItem[] = [
  { id: 'all', label: 'Все' },
  { id: 'leading', label: 'Лидирую' },
  { id: 'losing', label: 'Перебит' },
  { id: 'available', label: 'Доступные' },
]
