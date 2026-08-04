import {
  AuctionListRequest,
  AuctionListResponseBase,
  AuctionShowResponse,
  AuctionStatus,
  AuctionType,
} from '@/openapi/Api'
import { auctionStatusToNumeric } from '@/shared/lib'

import { detailToListItem } from './detail-to-list-item'

const DEFAULT_PAGE = 1
const DEFAULT_PER_PAGE = 20

const includesIgnoreCase = (value: string | undefined, query: string | undefined) => {
  if (!query) {
    return true
  }

  return (value ?? '').toLowerCase().includes(query.toLowerCase())
}

const parseDate = (value: string | undefined) => {
  if (!value) {
    return null
  }

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

const matchesAuction = (detail: AuctionShowResponse, filters: AuctionListRequest): boolean => {
  const listItem = detailToListItem(detail)

  if (filters.cargo_num && !includesIgnoreCase(listItem.main?.cargo_num, filters.cargo_num)) {
    return false
  }

  if (filters.status?.length) {
    const tradingStatus = listItem.trading?.status_mobile
    if (!tradingStatus || !filters.status.includes(tradingStatus)) {
      return false
    }
  }

  if (filters.statuses?.length) {
    const numericStatus = auctionStatusToNumeric(listItem.trading?.status as AuctionStatus | undefined)
    if (numericStatus === undefined || !filters.statuses.includes(numericStatus)) {
      return false
    }
  }

  if (filters.auc_type?.length) {
    const aucType = listItem.main?.auc_type
    if (!aucType || !filters.auc_type.includes(aucType as Exclude<AuctionType, AuctionType.Unknown>)) {
      return false
    }
  }

  if (filters.load_city && listItem.route?.load?.city !== filters.load_city) {
    return false
  }

  if (filters.unload_city && listItem.route?.unload?.city !== filters.unload_city) {
    return false
  }

  const loadDate = parseDate(listItem.route?.load?.date)
  const loadDateFrom = parseDate(filters.load_date_from)
  const loadDateTo = parseDate(filters.load_date_to)

  if (loadDateFrom && loadDate && loadDate < loadDateFrom) {
    return false
  }

  if (loadDateTo && loadDate && loadDate > loadDateTo) {
    return false
  }

  if (filters.is_available === true && !listItem.trading?.is_available) {
    return false
  }

  if (filters.is_bidder === true && !listItem.trading?.is_bidder) {
    return false
  }

  const currentPrice = listItem.trading?.price?.current

  if (filters.current_price_from != null && currentPrice != null && currentPrice < filters.current_price_from) {
    return false
  }

  if (filters.current_price_to != null && currentPrice != null && currentPrice > filters.current_price_to) {
    return false
  }

  return true
}

export const filterAuctions = (
  auctions: Map<string, AuctionShowResponse>,
  filters: AuctionListRequest = {},
): AuctionListResponseBase => {
  const page = filters.page ?? DEFAULT_PAGE
  const perPage = filters.per_page ?? DEFAULT_PER_PAGE

  const matched = [...auctions.values()]
    .filter((detail) => matchesAuction(detail, filters))
    .sort((left, right) => {
      const leftDate = new Date(left.main.created_at ?? 0).getTime()
      const rightDate = new Date(right.main.created_at ?? 0).getTime()
      return filters.is_oldest ? leftDate - rightDate : rightDate - leftDate
    })

  const total = matched.length
  const lastPage = Math.max(1, Math.ceil(total / perPage))
  const currentPage = Math.min(page, lastPage)
  const from = total === 0 ? 0 : (currentPage - 1) * perPage + 1
  const to = Math.min(currentPage * perPage, total)

  const data = matched.slice((currentPage - 1) * perPage, currentPage * perPage).map(detailToListItem)

  return {
    data,
    meta: {
      current_page: currentPage,
      from: total === 0 ? 0 : from,
      last_page: lastPage,
      per_page: perPage,
      to,
      total,
    },
  }
}
