export interface BetListParams {
  /** Включает в выдачу все ставки аукциона, а не только ставки текущего пользователя. */
  all?: boolean
}

class BetKeys {
  root = ['bets']

  lists = () => [...this.root, 'list']

  list = (auctionUuid: string, params: BetListParams = {}) => [
    ...this.lists(),
    auctionUuid,
    { all: params.all === true },
  ]

  setBet = (auctionUuid: string) => [...this.root, 'setBet', auctionUuid]
}

export const betKeys = new BetKeys()
