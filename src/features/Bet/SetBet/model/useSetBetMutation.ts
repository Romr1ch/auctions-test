import { useMutation, useQueryClient } from '@tanstack/react-query'

import { auctionKeys } from '@/entities/Auction'
import { betKeys } from '@/entities/Bet'
import { SetBetRequest } from '@/openapi/Api'
import { api } from '@/shared/api'

export const useSetBetMutation = (auctionUuid: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: betKeys.setBet(auctionUuid),
    meta: { hideError: true },
    mutationFn: async (body: SetBetRequest) => {
      await api.auctions.setBet(auctionUuid, body)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: auctionKeys.lists() })
      void queryClient.invalidateQueries({ queryKey: auctionKeys.detail(auctionUuid) })
      void queryClient.invalidateQueries({ queryKey: betKeys.lists() })
      void queryClient.invalidateQueries({ queryKey: betKeys.list(auctionUuid) })
    },
  })
}
