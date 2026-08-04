import { FC } from 'react'
import { createRootRouteWithContext, createRoute, redirect, stripSearchParams } from '@tanstack/react-router'

import { queryClient } from '@/app/lib'
import { Providers } from '@/app/providers'
import { /*Devtools,*/ Layout } from '@/app/ui'
import { auctionDetailQueryOptions } from '@/entities/Auction'
import { betListQueryOptions } from '@/entities/Bet'
import { parseAuctionListSearch } from '@/features/Auction/FilterList'
import { AuctionBetPage } from '@/pages/AuctionBet'
import { AuctionBetsPage } from '@/pages/AuctionBets'
import { AuctionDetailPage } from '@/pages/AuctionDetail'
import { AuctionListPage } from '@/pages/AuctionList'
import { defaultAuctionListSearch, RoutePath } from '@/shared/lib'

const RootLayout: FC = () => (
  <Providers>
    <Layout />
    {/*<Devtools />*/}
  </Providers>
)

export interface RouterContext {
  queryClient: typeof queryClient
}

/**
 * Loader только прогревает кэш. Ошибку он не пробрасывает, иначе роутер подменит страницу
 * своим error boundary вместо состояний «не найдено» и «повторить» внутри виджета.
 */
const warmUpQueries = async (promises: Promise<unknown>[]) => {
  await Promise.allSettled(promises)
}

export const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
})

export const auctionListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionList,
  validateSearch: parseAuctionListSearch,
  search: {
    middlewares: [stripSearchParams(defaultAuctionListSearch)],
  },
  component: AuctionListPage,
})

export const auctionDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionDetail,
  loader: ({ context, params }) =>
    warmUpQueries([context.queryClient.ensureQueryData(auctionDetailQueryOptions(params.auctionUuid))]),
  component: AuctionDetailPage,
})

export const auctionBetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionBets,
  loader: ({ context, params }) =>
    warmUpQueries([
      context.queryClient.ensureQueryData(auctionDetailQueryOptions(params.auctionUuid)),
      context.queryClient.ensureQueryData(betListQueryOptions(params.auctionUuid, { all: true })),
    ]),
  component: AuctionBetsPage,
})

export const auctionBetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionBet,
  loader: ({ context, params }) =>
    warmUpQueries([context.queryClient.ensureQueryData(auctionDetailQueryOptions(params.auctionUuid))]),
  component: AuctionBetPage,
})

export const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '$',
  beforeLoad: () => {
    throw redirect({ to: RoutePath.auctionList, search: defaultAuctionListSearch })
  },
})

export const routeTree = rootRoute.addChildren([
  auctionListRoute,
  auctionDetailRoute,
  auctionBetsRoute,
  auctionBetRoute,
  notFoundRoute,
])

export const getRouterContext = (): RouterContext => ({
  queryClient,
})
