import { AuctionListItem, AuctionListItemTrading, AuctionShowResponse, AuctionStatus } from '@/openapi/Api'

const AUCTION_STATUS_TO_NUMERIC: Partial<Record<AuctionStatus, number>> = {
  [AuctionStatus.Planning]: 1,
  [AuctionStatus.Auction]: 2,
  [AuctionStatus.DeterminateWinner]: 3,
  [AuctionStatus.WaitDeal]: 4,
  [AuctionStatus.InProgress]: 5,
  [AuctionStatus.Finished]: 6,
  [AuctionStatus.Stopped]: 7,
}

export const auctionStatusToNumeric = (status?: AuctionStatus): number | undefined => {
  if (!status) {
    return undefined
  }

  return AUCTION_STATUS_TO_NUMERIC[status]
}

export const detailToListItem = (detail: AuctionShowResponse): AuctionListItem => {
  const loadRoute = detail.routes[0]
  const unloadRoute = detail.routes[detail.routes.length - 1]

  return {
    main: {
      id: detail.main.id,
      cargo_num: detail.main.cargo_num,
      cargo_date: detail.main.cargo_date,
      auc_type: detail.main.auc_type,
      order_uid: detail.main.order_uid,
      created_at: detail.main.created_at,
      priority_sort: 0,
      is_assembly: false,
      price_per_km: detail.trading.price?.price_per_km ?? null,
    },
    organizer: {
      subscriber_id: detail.organizer.subscriber_id,
      organization_id: detail.organizer.organization_id,
      organization_name: detail.organizer.organization_name,
      organization_inn: detail.organizer.organization_inn,
      organization_kpp: detail.organizer.organization_kpp,
      is_hide_organization: false,
    },
    route: {
      load: {
        city: loadRoute?.location?.city_name,
        city_gc_id: loadRoute?.location?.city_gc_id,
        date: loadRoute?.start_date,
        address: loadRoute?.location?.loading_address,
      },
      unload: {
        city: unloadRoute?.location?.city_name,
        city_gc_id: unloadRoute?.location?.city_gc_id,
        date: unloadRoute?.start_date,
        address: unloadRoute?.location?.loading_address,
      },
    },
    cargo: {
      name: loadRoute?.cargo?.name ?? 'Груз',
      weight: Number.parseFloat(loadRoute?.cargo?.weight ?? '0') || 0,
      volume: Number.parseFloat(loadRoute?.cargo?.volume ?? '0') || 0,
      body_type: detail.cargo.body_type,
      truck_count: detail.cargo.truck_count,
      is_cargo: true,
      loading_types: detail.cargo.loading_types,
      docs: detail.cargo.docs,
      car: detail.cargo.car
        ? {
            type: detail.cargo.car.type,
            weight: detail.cargo.car.weight ?? undefined,
            volume: detail.cargo.car.volume ?? undefined,
            width: detail.cargo.car.width ?? undefined,
            length: detail.cargo.car.length ?? undefined,
            height: detail.cargo.car.height ?? undefined,
          }
        : null,
    },
    trading: {
      status: detail.trading.status,
      status_mobile: detail.trading.status_mobile as AuctionListItemTrading['status_mobile'],
      start_time: detail.trading.start_time,
      stop_time: detail.trading.stop_time,
      bid_measurement_type: detail.trading.bid_measurement_type ?? null,
      can_set_bet: detail.trading.can_set_bet,
      allow_counter_bets: detail.trading.allow_counter_bets,
      hide_points_address_and_contacts: detail.trading.hide_points_address_and_contacts,
      is_bidder: detail.trading.is_bidder,
      is_available: detail.trading.can_set_bet,
      is_accredited: true,
      is_favorite: detail.trading.is_favorite,
      price: detail.trading.price
        ? {
            start: detail.trading.price.start ?? undefined,
            current: detail.trading.price.current ?? undefined,
            current_no_vat: detail.trading.price.current_no_vat ?? undefined,
          }
        : null,
      your: detail.trading.your
        ? {
            bet: detail.trading.your.bet,
            last_bet: detail.trading.your.last_bet,
          }
        : null,
      red_bet_with_vat: detail.trading.red_bet_with_vat,
      red_bet_no_vat: detail.trading.red_bet_no_vat,
      is_last_bet_with_vat: detail.trading.is_last_bet_with_vat ?? undefined,
    },
    payment: {
      form: detail.payment.form,
      currency_code: detail.payment.currency_code,
    },
  }
}

export const syncListItemFromDetail = (listItem: AuctionListItem, detail: AuctionShowResponse): AuctionListItem => {
  const mapped = detailToListItem(detail)

  return {
    ...listItem,
    trading: mapped.trading,
    main: {
      ...listItem.main,
      price_per_km: mapped.main?.price_per_km,
    },
  }
}
