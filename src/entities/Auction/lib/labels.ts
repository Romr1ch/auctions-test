import { AuctionStatus, AuctionType, TradingStatus } from '@/openapi/Api'

export const auctionTypeLabel: Record<Exclude<AuctionType, AuctionType.Unknown>, string> = {
  [AuctionType.Request]: 'Запрос',
  [AuctionType.Up]: 'Повышение',
  [AuctionType.Down]: 'Понижение',
  [AuctionType.FixPrice]: 'Фикс. цена',
}

export const auctionStatusLabel: Record<Exclude<AuctionStatus, AuctionStatus.Unknown>, string> = {
  [AuctionStatus.Planning]: 'Планирование',
  [AuctionStatus.Auction]: 'Торги',
  [AuctionStatus.DeterminateWinner]: 'Определение победителя',
  [AuctionStatus.WaitDeal]: 'Ожидание сделки',
  [AuctionStatus.InProgress]: 'В работе',
  [AuctionStatus.Finished]: 'Завершён',
  [AuctionStatus.Stopped]: 'Остановлен',
  [AuctionStatus.Canceled]: 'Отменён',
}

export const tradingStatusLabel: Partial<Record<TradingStatus, string>> = {
  [TradingStatus.Leading]: 'Лидируете ↑',
  [TradingStatus.Losing]: 'Перебиты ↓',
  [TradingStatus.Winner]: 'Победитель ★',
  [TradingStatus.Confirmed]: 'Подтверждён',
}

export const isActiveAuctionStatus = (status?: AuctionStatus) => {
  return (
    status === AuctionStatus.Planning ||
    status === AuctionStatus.Auction ||
    status === AuctionStatus.DeterminateWinner ||
    status === AuctionStatus.WaitDeal ||
    status === AuctionStatus.InProgress
  )
}

export const isClosedAuctionStatus = (status?: AuctionStatus) => {
  return status === AuctionStatus.Finished || status === AuctionStatus.Stopped || status === AuctionStatus.Canceled
}
