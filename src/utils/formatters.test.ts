import { describe, expect, it } from 'vitest'
import type { User } from '@/Domain/Entities/User'
import { formatRequestDate, getUserFullName, formatBudget } from './formatters'

describe('formatRequestDate', () => {
  it('formats an ISO date string as a short US date', () => {
    expect(formatRequestDate('2026-08-05T10:00:00Z')).toBe('Aug 5, 2026')
  })
})

describe('getUserFullName', () => {
  it('joins first and last name', () => {
    const user = { firstName: 'Mobina', lastName: 'Rashidi' } as User
    expect(getUserFullName(user)).toBe('Mobina Rashidi')
  })
})

describe('formatBudget', () => {
  it('returns null for null input', () => {
    expect(formatBudget(null)).toBeNull()
  })

  it('returns null for undefined input', () => {
    expect(formatBudget(undefined)).toBeNull()
  })

  it('formats a number with locale separators', () => {
    expect(formatBudget(450000)).toBe('450,000')
  })

  it('formats zero as "0"', () => {
    expect(formatBudget(0)).toBe('0')
  })
})