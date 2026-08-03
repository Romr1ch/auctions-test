import { BetItem } from '@/openapi/Api'

export const getBetListStats = (bets: BetItem[]) => {
  const participantIds = new Set<number>()

  bets.forEach((bet) => {
    const participantId = bet.subscriber_id ?? bet.organization_id

    if (participantId != null) {
      participantIds.add(participantId)
    }
  })

  return {
    betsCount: bets.length,
    participantsCount: participantIds.size,
  }
}
