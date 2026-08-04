import { AuctionListSearch } from '@/features/Auction/FilterList'
import { AuctionListRequest, AuctionStatus, AuctionType, TradingStatus } from '@/openapi/Api'
import { auctionStatusToNumeric, parseCsv } from '@/shared/lib'

const perPage = 6

type RequestableAucType = Exclude<AuctionType, AuctionType.Unknown>

/** Значения приходят из URL, поэтому мусорные строки отбрасываем, а не отправляем в запрос. */
const isRequestableAucType = (value: string): value is RequestableAucType => {
  return Object.values(AuctionType).includes(value as AuctionType) && value !== AuctionType.Unknown
}

const isTradingStatus = (value: string): value is TradingStatus => {
  return Object.values(TradingStatus).includes(value as TradingStatus)
}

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
    per_page: perPage,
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

  const userStatus = parseCsv(search.user_status).filter(isTradingStatus)

  if (userStatus.length > 0 && search.quick === 'all') {
    request.status = userStatus
  }

  const aucTypes = parseCsv(search.auc_types).filter(isRequestableAucType)

  if (aucTypes.length > 0) {
    request.auc_type = aucTypes
  }

  return request
}

const filterPresenceChecks: ((search: AuctionListSearch) => boolean)[] = [
  (search) => Boolean(search.cargo_num),
  (search) => Boolean(search.statuses),
  (search) => Boolean(search.user_status),
  (search) => Boolean(search.auc_types),
  (search) => Boolean(search.load_city),
  (search) => Boolean(search.unload_city),
  (search) => Boolean(search.load_date_from || search.load_date_to),
  (search) => search.is_available,
  (search) => search.is_bidder,
  (search) => search.price_from != null || search.price_to != null,
  (search) => search.quick !== 'all',
]

export const countActiveFilters = (search: AuctionListSearch) => {
  return filterPresenceChecks.reduce((count, isActive) => (isActive(search) ? count + 1 : count), 0)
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

/** Только те значения TradingStatus, которые может вернуть list-DTO. */
export const userStatusFilterOptions = [
  { value: TradingStatus.NotParticipating, label: 'Не участвую' },
  { value: TradingStatus.Leading, label: 'Лидирую' },
  { value: TradingStatus.Losing, label: 'Перебит' },
  { value: TradingStatus.Winner, label: 'Победитель' },
  { value: TradingStatus.Confirmed, label: 'Подтверждён' },
]
