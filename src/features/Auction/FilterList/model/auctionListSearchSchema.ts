import { z } from 'zod'

import { defaultAuctionListSearch } from '@/shared/lib'

export const quickFilterValues = ['all', 'leading', 'losing', 'available'] as const

export const auctionListSearchSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
  cargo_num: z.string().trim().catch(''),
  quick: z.enum(quickFilterValues).catch('all'),
  statuses: z.string().catch(''),
  user_status: z.string().catch(''),
  auc_types: z.string().catch(''),
  load_city: z.string().catch(''),
  unload_city: z.string().catch(''),
  load_date_from: z.string().catch(''),
  load_date_to: z.string().catch(''),
  is_available: z
    .union([z.literal('true'), z.literal('false'), z.boolean()])
    .transform((value) => value === true || value === 'true')
    .catch(false),
  is_bidder: z
    .union([z.literal('true'), z.literal('false'), z.boolean()])
    .transform((value) => value === true || value === 'true')
    .catch(false),
  price_from: z.coerce.number().nonnegative().optional().catch(undefined),
  price_to: z.coerce.number().nonnegative().optional().catch(undefined),
})

export interface AuctionListSearch extends z.infer<typeof auctionListSearchSchema> {}

export { defaultAuctionListSearch }

export const parseAuctionListSearch = (search: Record<string, unknown>): AuctionListSearch => {
  return auctionListSearchSchema.parse(search)
}
