import { auctionStatusToNumeric } from '@/entities/Auction'
import { AuctionListRequest, AuctionStatus, AuctionType, TradingStatus } from '@/openapi/Api'
import { parseCsv } from '@/shared/lib'

import { AuctionListSearch } from './auctionListSearchSchema'

const quickFilterToRequest = (quick: AuctionListSearch['quick']): Partial<AuctionListRequest> => {
  switch (quick) {
    case 'leading':
      return { status: [TradingStatus.Leading] }

    case 'losing':
      return { status: [TradingStatus.Losing] }

    case 'available':
      return { is_available: true }

    default:
      return {}
  }
}

export const mapSearchToListRequest = (search: AuctionListSearch): AuctionListRequest => {
  const request: AuctionListRequest = {
    page: search.page,
    per_page: 6,
    cargo_num: search.cargo_num || undefined,
    load_city: search.load_city || undefined,
    unload_city: search.unload_city || undefined,
    load_date_from: search.load_date_from ? `${search.load_date_from}T00:00:00+03:00` : undefined,
    load_date_to: search.load_date_to ? `${search.load_date_to}T23:59:59+03:00` : undefined,
    is_available: search.is_available || undefined,
    is_bidder: search.is_bidder || undefined,
    current_price_from: search.price_from ?? undefined,
    current_price_to: search.price_to ?? undefined,
    ...quickFilterToRequest(search.quick),
  }

  const statuses = parseCsv(search.statuses)
    .map((value) => Number.parseInt(value, 10))
    .filter((value) => !Number.isNaN(value))

  if (statuses.length > 0) {
    request.statuses = statuses
  }

  const userStatus = parseCsv(search.user_status) as TradingStatus[]

  if (userStatus.length > 0 && search.quick === 'all') {
    request.status = userStatus
  }

  const aucTypes = parseCsv(search.auc_types) as AuctionType[]

  if (aucTypes.length > 0) {
    request.auc_type = aucTypes.filter((type) => type !== AuctionType.Unknown)
  }

  return request
}

export const countActiveFilters = (search: AuctionListSearch) => {
  let count = 0

  if (search.cargo_num) count += 1

  if (search.statuses) count += 1

  if (search.user_status) count += 1

  if (search.auc_types) count += 1

  if (search.load_city) count += 1

  if (search.unload_city) count += 1

  if (search.load_date_from || search.load_date_to) count += 1

  if (search.is_available) count += 1

  if (search.is_bidder) count += 1

  if (search.price_from != null || search.price_to != null) count += 1

  if (search.quick !== 'all') count += 1

  return count
}

export const auctionStatusFilterOptions = [
  { value: auctionStatusToNumeric(AuctionStatus.Planning), label: 'Планирование' },
  { value: auctionStatusToNumeric(AuctionStatus.Auction), label: 'Торги' },
  { value: auctionStatusToNumeric(AuctionStatus.InProgress), label: 'В работе' },
  { value: auctionStatusToNumeric(AuctionStatus.Finished), label: 'Завершён' },
  { value: auctionStatusToNumeric(AuctionStatus.Stopped), label: 'Остановлен' },
].filter((option) => option.value != null) as { value: number; label: string }[]

export const auctionTypeFilterOptions = [
  { value: AuctionType.Request, label: 'Запрос' },
  { value: AuctionType.Up, label: 'Повышение' },
  { value: AuctionType.Down, label: 'Понижение' },
  { value: AuctionType.FixPrice, label: 'Фикс. цена' },
]
