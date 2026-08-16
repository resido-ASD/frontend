import { describe, expect, it } from 'vitest'
import type { User } from '@/Domain/Entities/User'
import {
  formatRequestDate,
  getUserFullName,
  formatBudget,
  formatTimeRange,
  formatPercent,
  formatMinutes,
} from './formatters'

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

describe('formatTimeRange', () => {
  it('formats the date once with a start and end time', () => {
    expect(
      formatTimeRange('2026-08-10T09:00:00Z', '2026-08-10T10:30:00Z')
    ).toBe('Aug 10, 2026 · 09:00 AM – 10:30 AM')
  })
})

describe('formatPercent', () => {
  it('rounds the value and appends a percent sign', () => {
    expect(formatPercent(50)).toBe('50%')
    expect(formatPercent(33.33)).toBe('33%')
    expect(formatPercent(0)).toBe('0%')
  })

  it('returns an em dash for missing values', () => {
    expect(formatPercent(null)).toBe('—')
    expect(formatPercent(undefined)).toBe('—')
  })
})

describe('formatMinutes', () => {
  it('formats minute counts as hours and minutes', () => {
    expect(formatMinutes(90)).toBe('1h 30m')
    expect(formatMinutes(60)).toBe('1h')
    expect(formatMinutes(30)).toBe('30m')
    expect(formatMinutes(0)).toBe('0m')
  })
})