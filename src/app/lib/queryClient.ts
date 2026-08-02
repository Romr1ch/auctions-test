import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

import { onMutationError, onQueryError } from '@/shared/api'

declare global {
  interface Window {
    __AUCTION_QUERY_CLIENT__?: QueryClient
  }
}

const createQueryClient = () =>
  new QueryClient({
    queryCache: new QueryCache({
      onError: onQueryError,
    }),
    mutationCache: new MutationCache({
      onError: onMutationError,
    }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: 1,
      },
    },
  })

export const queryClient =
  import.meta.env.DEV && typeof window !== 'undefined'
    ? (window.__AUCTION_QUERY_CLIENT__ ??= createQueryClient())
    : createQueryClient()
