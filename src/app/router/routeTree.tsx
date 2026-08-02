import { FC } from 'react'
import { createRootRoute, createRoute, redirect, stripSearchParams, useParams } from '@tanstack/react-router'

import { queryClient } from '@/app/lib'
import { Providers } from '@/app/providers'
import { /*Devtools,*/ Layout } from '@/app/ui'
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

export const rootRoute = createRootRoute({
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

const AuctionDetailPageRoute: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionDetail })

  return <AuctionDetailPage auctionUuid={auctionUuid} />
}

const AuctionBetsPageRoute: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionBets })

  return <AuctionBetsPage auctionUuid={auctionUuid} />
}

const AuctionBetPageRoute: FC = () => {
  const { auctionUuid } = useParams({ from: RoutePath.auctionBet })

  return <AuctionBetPage auctionUuid={auctionUuid} />
}

export const auctionDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionDetail,
  component: AuctionDetailPageRoute,
})

export const auctionBetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionBets,
  component: AuctionBetsPageRoute,
})

export const auctionBetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.auctionBet,
  component: AuctionBetPageRoute,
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

export interface RouterContext {
  queryClient: typeof queryClient
}

export const getRouterContext = (): RouterContext => ({
  queryClient,
})
