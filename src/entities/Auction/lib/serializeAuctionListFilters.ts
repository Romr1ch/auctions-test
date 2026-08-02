/* eslint-disable @typescript-eslint/no-unused-vars */
import { AuctionListRequest } from '@/openapi/Api'

export const serializeAuctionListFilters = (filters: AuctionListRequest = {}): AuctionListRequest => {
  const result: AuctionListRequest = {}

  if (filters.page != null) result.page = filters.page

  if (filters.per_page != null) result.per_page = filters.per_page

  if (filters.is_oldest != null) result.is_oldest = filters.is_oldest

  if (filters.sort != null) result.sort = filters.sort

  if (filters.cargo_num) result.cargo_num = filters.cargo_num

  if (filters.load_city) result.load_city = filters.load_city

  if (filters.unload_city) result.unload_city = filters.unload_city

  if (filters.load_date_from) result.load_date_from = filters.load_date_from

  if (filters.load_date_to) result.load_date_to = filters.load_date_to

  if (filters.is_available != null) result.is_available = filters.is_available

  if (filters.is_bidder != null) result.is_bidder = filters.is_bidder

  if (filters.current_price_from != null) result.current_price_from = filters.current_price_from

  if (filters.current_price_to != null) result.current_price_to = filters.current_price_to

  if (filters.status?.length) result.status = filters.status

  if (filters.statuses?.length) result.statuses = filters.statuses

  if (filters.auc_type?.length) result.auc_type = filters.auc_type

  return result
}

export const sameAuctionListFiltersExceptPage = (left: AuctionListRequest, right: AuctionListRequest) => {
  const { page: _, ...leftRest } = serializeAuctionListFilters(left)
  const { page: __, ...rightRest } = serializeAuctionListFilters(right)

  return JSON.stringify(leftRest) === JSON.stringify(rightRest)
}
