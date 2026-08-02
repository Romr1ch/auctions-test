import { defaultAuctionListSearch } from './defaultAuctionListSearch'

export const compactAuctionListSearch = <T extends Record<string, unknown>>(search: T): Partial<T> => {
  const result: Partial<T> = {}

  for (const key of Object.keys(search) as (keyof T)[]) {
    const defaultValue = defaultAuctionListSearch[key as keyof typeof defaultAuctionListSearch]

    if (search[key] !== defaultValue) {
      result[key] = search[key]
    }
  }

  return result
}
