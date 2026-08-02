import {
  AuctionShowResponse,
  AuctionStatus,
  AuctionType,
  BetItem,
  BidMeasurementType,
  OperationType,
  PaymentDelayType,
  TradingStatus,
} from '@/openapi/Api'

import { CITIES } from './cities.dict'

export const CURRENT_USER_SUBSCRIBER_ID = 99

const VAT_MULTIPLIER = 1.2

export const priceNoVat = (priceWithVat: number) => Math.round((priceWithVat / VAT_MULTIPLIER) * 100) / 100

interface AuctionSeed {
  uuid: string
  detail: AuctionShowResponse
  bets: BetItem[]
}

let betIdCounter = 100

export const createBet = (params: {
  auctionId: number
  subscriberId: number
  priceWithVat: number
  organizationName: string
  place?: number | null
  isWin?: boolean
  isRejected?: boolean
  cancelReason?: string
  createdAt?: string
}): BetItem => {
  betIdCounter += 1

  return {
    id: betIdCounter,
    created_at: params.createdAt ?? '2026-05-25T16:05:00+03:00',
    auction_id: params.auctionId,
    subscriber_id: params.subscriberId,
    contact_name: 'Иванов Иван',
    contact_phone: '+79001234567',
    price_with_vat: params.priceWithVat,
    price_no_vat: priceNoVat(params.priceWithVat),
    organization_id: params.subscriberId,
    organization_inn: '9616244307',
    organization_name: params.organizationName,
    is_rejected: params.isRejected ?? false,
    is_counter: false,
    place: params.place ?? null,
    is_win: params.isWin ?? false,
    run_number: 0,
    cancel_reason: params.cancelReason ?? '',
    price_info: {
      price_with_vat: params.priceWithVat,
      price_no_vat: priceNoVat(params.priceWithVat),
      payment_type: 'Безналичная с НДС',
      vat_rate: '20',
    },
  }
}

interface CreateAuctionParams {
  uuid: string
  id: number
  cargoNum: string
  aucType: AuctionType
  status: AuctionStatus
  tradingStatus: TradingStatus
  loadCity: string
  unloadCity: string
  currentPrice: number
  availablePrice: number
  minPrice?: number
  maxPrice?: number
  step?: number
  canSetBet?: boolean
  isBidder?: boolean
  hasUserBet?: boolean
  userLastBet?: number | null
  hideBetsHistory?: boolean
  hidePoints?: boolean
  noViewCargoPrice?: boolean
  distance?: number
  loadDate?: string
  bets?: BetItem[]
}

export const createAuctionSeed = ({
  uuid,
  id,
  cargoNum,
  aucType,
  status,
  tradingStatus,
  loadCity,
  unloadCity,
  currentPrice,
  availablePrice,
  minPrice,
  maxPrice,
  step = 500,
  canSetBet = true,
  isBidder = false,
  hasUserBet = false,
  userLastBet = null,
  hideBetsHistory = false,
  hidePoints = false,
  noViewCargoPrice = false,
  distance = 1500,
  loadDate = '2026-05-26T09:00:00+03:00',
  bets = [],
}: CreateAuctionParams): AuctionSeed => {
  const loadCityMeta = CITIES.find((city) => city.name === loadCity) ?? CITIES[2]
  const unloadCityMeta = CITIES.find((city) => city.name === unloadCity) ?? CITIES[0]

  const detail: AuctionShowResponse = {
    main: {
      id,
      cargo_num: cargoNum,
      cargo_date: loadDate,
      order_uid: uuid,
      auc_type: aucType,
      created_at: '2026-05-25T11:48:20+03:00',
    },
    organizer: {
      subscriber_id: 98,
      subscriber_code: '12345',
      infobase_code: 'RU_Cargo_01',
      organization_name: 'ЛИМ',
      organization_inn: '7703769184',
      organization_kpp: '770301001',
      organization_id: 340,
    },
    contacts: hidePoints
      ? []
      : [
          {
            name: 'Иванов Иван Иванович',
            phone: '+79001234567',
            email: 'ivanov@example.com',
            uid: '550e8400-e29b-41d4-a716-446655440000',
          },
        ],
    cargo: {
      price: noViewCargoPrice ? '0' : '150000',
      currency: 643,
      is_international: false,
      distance,
      truck_count: 1,
      body_type: 'тентованный',
      containered: false,
      loading_types: { side: true, top: false, rear: true, full: false },
      docs: { tir: false, cmr: true, t1: false, med: false },
      car: {
        type: 'Тягач',
        weight: 20,
        volume: 82,
        width: 2.4,
        length: 13.6,
        height: 2.7,
      },
    },
    trading: {
      status,
      status_mobile: tradingStatus,
      start_time: '2026-05-25T16:03:00+03:00',
      stop_time: '2026-05-26T18:00:00+03:00',
      bid_measurement_type: BidMeasurementType.PerRoute,
      can_set_bet: canSetBet,
      allow_counter_bets: true,
      hide_bets_history: hideBetsHistory,
      hide_places: false,
      no_view_cargo_price: noViewCargoPrice,
      hide_points_address_and_contacts: hidePoints,
      is_bidder: isBidder,
      is_favorite: false,
      red_bet_with_vat: false,
      red_bet_no_vat: false,
      send_deal_before_load: false,
      price: {
        start: currentPrice + step * 4,
        start_no_vat: priceNoVat(currentPrice + step * 4),
        current: currentPrice,
        current_no_vat: priceNoVat(currentPrice),
        available: availablePrice,
        available_no_vat: priceNoVat(availablePrice),
        min: minPrice ?? null,
        min_no_vat: minPrice ? priceNoVat(minPrice) : null,
        max: maxPrice ?? null,
        max_no_vat: maxPrice ? priceNoVat(maxPrice) : null,
        step,
        step_no_vat: priceNoVat(step),
        price_per_km: distance > 0 ? Math.round((priceNoVat(currentPrice) / distance) * 100) / 100 : 0,
      },
      your: {
        bet: hasUserBet,
        last_bet: userLastBet,
        last_bet_with_vat: userLastBet,
        win: tradingStatus === TradingStatus.Winner,
      },
      settings: {
        prolong_after_bet: 10,
        winner_confirm: 1,
        transmission_time_in: 24,
        coefficient: 10,
      },
    },
    payment: {
      condition: 'По оригиналам накладных (ТН, ТТН, CMR)',
      form: 'Безналичная с НДС',
      delay: 30,
      delay_type: PaymentDelayType.CalendarDays,
      currency_code: '643',
      prepay: '0',
    },
    assembly: {
      num: null,
    },
    routes: [
      {
        row_num: 1,
        op_type: OperationType.Loading,
        start_date: loadDate,
        end_date: loadDate,
        contractor: 'ООО Грузоотправитель',
        contractor_inn: '7701234567',
        location: {
          city_name: loadCity,
          city_full_name: `${loadCity}, Россия`,
          city_gc_id: loadCityMeta.gc_id,
          loading_address: hidePoints ? '' : `ул. Транспортная, 9, ${loadCity}`,
          lon: 56.25,
          lat: 58.01,
        },
        cargo: {
          name: 'Мороженое',
          weight: '10.000',
          volume: '20.000',
        },
        contact: {
          name: hidePoints ? '' : 'Петров Пётр',
          phone: hidePoints ? '' : '+79007654321',
        },
      },
      {
        row_num: 2,
        op_type: OperationType.Unloading,
        start_date: '2026-05-27T09:00:00+03:00',
        end_date: '2026-05-27T18:00:00+03:00',
        contractor: 'ООО Получатель',
        contractor_inn: '7707654321',
        location: {
          city_name: unloadCity,
          city_full_name: `${unloadCity}, Россия`,
          city_gc_id: unloadCityMeta.gc_id,
          loading_address: hidePoints ? '' : `ул. Складская, 1, ${unloadCity}`,
          lon: 37.62,
          lat: 55.75,
        },
        cargo: {
          name: 'Мороженое',
          weight: '10.000',
          volume: '20.000',
        },
        contact: {
          name: hidePoints ? '' : 'Сидоров Сидор',
          phone: hidePoints ? '' : '+79001112233',
        },
      },
    ],
    admitted_organizations: [
      {
        id: 14,
        inn: '9616244307',
        is_main: true,
        name: 'ООО Перевозчик',
        full_name: 'Общество с ограниченной ответственностью Перевозчик',
        subscriber_id: 13,
        subscriber_code: '54321',
        infobase_code: 'RU_Cargo_01',
        hide_me: false,
        current_vat_rate: '20',
      },
    ],
    hide_bets_history: hideBetsHistory,
  }

  return { uuid, detail, bets }
}

export const createAuctionSeeds = (): AuctionSeed[] => [
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440001',
    id: 1001,
    cargoNum: '00000001001',
    aucType: AuctionType.Down,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Пермь',
    unloadCity: 'Москва',
    currentPrice: 30000,
    availablePrice: 29500,
    minPrice: 20000,
    maxPrice: 30000,
    canSetBet: true,
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440002',
    id: 1002,
    cargoNum: '00000001002',
    aucType: AuctionType.Up,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.Leading,
    loadCity: 'Москва',
    unloadCity: 'Санкт-Петербург',
    currentPrice: 45000,
    availablePrice: 45500,
    minPrice: 40000,
    maxPrice: 60000,
    canSetBet: true,
    isBidder: true,
    hasUserBet: true,
    userLastBet: 45000,
    bets: [
      createBet({
        auctionId: 1002,
        subscriberId: CURRENT_USER_SUBSCRIBER_ID,
        priceWithVat: 45000,
        organizationName: 'Моя компания',
        place: 1,
        isWin: false,
      }),
      createBet({
        auctionId: 1002,
        subscriberId: 13,
        priceWithVat: 44000,
        organizationName: 'ООО Конкурент',
        place: 2,
      }),
    ],
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440003',
    id: 1003,
    cargoNum: '00000001003',
    aucType: AuctionType.FixPrice,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.Losing,
    loadCity: 'Екатеринбург',
    unloadCity: 'Казань',
    currentPrice: 25000,
    availablePrice: 25000,
    canSetBet: true,
    isBidder: true,
    hasUserBet: true,
    userLastBet: 26000,
    bets: [
      createBet({
        auctionId: 1003,
        subscriberId: 13,
        priceWithVat: 25000,
        organizationName: 'ООО Лидер',
        place: 1,
      }),
      createBet({
        auctionId: 1003,
        subscriberId: CURRENT_USER_SUBSCRIBER_ID,
        priceWithVat: 26000,
        organizationName: 'Моя компания',
        place: 2,
      }),
    ],
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440004',
    id: 1004,
    cargoNum: '00000001004',
    aucType: AuctionType.Request,
    status: AuctionStatus.Planning,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Новосибирск',
    unloadCity: 'Москва',
    currentPrice: 55000,
    availablePrice: 55000,
    canSetBet: false,
    loadDate: '2026-06-01T09:00:00+03:00',
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440005',
    id: 1005,
    cargoNum: '00000001005',
    aucType: AuctionType.Down,
    status: AuctionStatus.Finished,
    tradingStatus: TradingStatus.Winner,
    loadCity: 'Пермь',
    unloadCity: 'Екатеринбург',
    currentPrice: 18000,
    availablePrice: 18000,
    canSetBet: false,
    isBidder: true,
    hasUserBet: true,
    userLastBet: 18000,
    bets: [
      createBet({
        auctionId: 1005,
        subscriberId: CURRENT_USER_SUBSCRIBER_ID,
        priceWithVat: 18000,
        organizationName: 'Моя компания',
        place: 1,
        isWin: true,
      }),
    ],
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440006',
    id: 1006,
    cargoNum: '00000001006',
    aucType: AuctionType.Down,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Москва',
    unloadCity: 'Пермь',
    currentPrice: 32000,
    availablePrice: 31500,
    hideBetsHistory: true,
    canSetBet: true,
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440007',
    id: 1007,
    cargoNum: '00000001007',
    aucType: AuctionType.Down,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Казань',
    unloadCity: 'Новосибирск',
    currentPrice: 41000,
    availablePrice: 40500,
    hidePoints: true,
    canSetBet: true,
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440008',
    id: 1008,
    cargoNum: '00000001008',
    aucType: AuctionType.Down,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Санкт-Петербург',
    unloadCity: 'Москва',
    currentPrice: 22000,
    availablePrice: 21500,
    noViewCargoPrice: true,
    canSetBet: true,
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440009',
    id: 1009,
    cargoNum: '00000001009',
    aucType: AuctionType.Down,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Пермь',
    unloadCity: 'Казань',
    currentPrice: 35000,
    availablePrice: 34500,
    canSetBet: true,
    bets: [],
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440010',
    id: 1010,
    cargoNum: '00000001010',
    aucType: AuctionType.Up,
    status: AuctionStatus.Stopped,
    tradingStatus: TradingStatus.NotParticipating,
    loadCity: 'Москва',
    unloadCity: 'Новосибирск',
    currentPrice: 70000,
    availablePrice: 70500,
    canSetBet: false,
    bets: [
      createBet({
        auctionId: 1010,
        subscriberId: 13,
        priceWithVat: 70000,
        organizationName: 'ООО Перевозчик',
        place: 1,
        isRejected: true,
        cancelReason: 'Ставка отменена организатором',
      }),
    ],
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440011',
    id: 1011,
    cargoNum: '00000001011',
    aucType: AuctionType.Down,
    status: AuctionStatus.Auction,
    tradingStatus: TradingStatus.Leading,
    loadCity: 'Екатеринбург',
    unloadCity: 'Москва',
    currentPrice: 28000,
    availablePrice: 27500,
    canSetBet: true,
    isBidder: true,
    hasUserBet: true,
    userLastBet: 27500,
    bets: [
      createBet({
        auctionId: 1011,
        subscriberId: CURRENT_USER_SUBSCRIBER_ID,
        priceWithVat: 27500,
        organizationName: 'Моя компания',
        place: 1,
      }),
    ],
  }),
  createAuctionSeed({
    uuid: '550e8400-e29b-41d4-a716-446655440012',
    id: 1012,
    cargoNum: '00000001012',
    aucType: AuctionType.Down,
    status: AuctionStatus.WaitDeal,
    tradingStatus: TradingStatus.Confirmed,
    loadCity: 'Москва',
    unloadCity: 'Пермь',
    currentPrice: 33000,
    availablePrice: 33000,
    canSetBet: false,
    isBidder: true,
    hasUserBet: true,
    userLastBet: 33000,
  }),
]

export type { AuctionSeed }
