import { describe, expect, it } from 'vitest'

import { getBetListStats } from '@/entities/Bet'

describe('getBetListStats', () => {
  it('returns zeros for an empty list', () => {
    expect(getBetListStats([])).toEqual({ betsCount: 0, participantsCount: 0 })
  })

  it('counts one participant per subscriber regardless of the number of bets', () => {
    expect(
      getBetListStats([
        { id: 1, subscriber_id: 10 },
        { id: 2, subscriber_id: 10 },
        { id: 3, subscriber_id: 20 },
      ]),
    ).toEqual({ betsCount: 3, participantsCount: 2 })
  })

  it('falls back to organization_id when subscriber_id is missing', () => {
    expect(getBetListStats([{ id: 1, organization_id: 55 }, { id: 2 }])).toEqual({
      betsCount: 2,
      participantsCount: 1,
    })
  })
})
