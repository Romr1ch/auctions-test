import { useQuery } from '@tanstack/react-query'

import { auctionListQueryOptions } from '@/entities/Auction'
import { AuctionListResponseBase } from '@/openapi/Api'

export const selectAuctionFilterCities = (response: AuctionListResponseBase): string[] => {
  const cities = new Set<string>()

  for (const item of response.data ?? []) {
    const loadCity = item.route?.load?.city
    const unloadCity = item.route?.unload?.city

    if (loadCity) {
      cities.add(loadCity)
    }

    if (unloadCity) {
      cities.add(unloadCity)
    }
  }

  return [...cities].sort((left, right) => left.localeCompare(right, 'ru'))
}

export const useAuctionFilterCitiesQuery = () => {
  return useQuery({
    ...auctionListQueryOptions({ per_page: 100, page: 1 }),
    select: selectAuctionFilterCities,
  })
}
