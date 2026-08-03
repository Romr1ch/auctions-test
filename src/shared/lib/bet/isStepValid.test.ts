import { describe, expect, it } from 'vitest'

import { isStepValid } from '@/shared/lib'

describe('isStepValid', () => {
  it('returns true when price differs from origin by step multiple', () => {
    expect(isStepValid(29500, 500, 30000)).toBe(true)
    expect(isStepValid(30000, 500, 30000)).toBe(true)
  })

  it('returns false for invalid step remainder', () => {
    expect(isStepValid(29750, 500, 30000)).toBe(false)
  })
})
