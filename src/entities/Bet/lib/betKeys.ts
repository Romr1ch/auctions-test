class BetKeys {
  root = ['bets']

  lists = () => [...this.root, 'list']

  list = (auctionUuid: string, isAll = false) => [...this.lists(), auctionUuid, { isAll }]

  setBet = (auctionUuid: string) => [...this.root, 'setBet', auctionUuid]
}

export const betKeys = new BetKeys()
