import type { User } from '@/Domain/Entities/User'

export const formatRequestDate = (dateString: string): string =>
  new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

export const getUserFullName = (user: User): string =>
  `${user.firstName} ${user.lastName}`

export const formatBudget = (amount: number | null | undefined): string | null => {
  if (amount === null || amount === undefined) return null
  return amount.toLocaleString('en-US')
}

export const formatTimeRange = (startTime: string, endTime: string): string => {
  const start = new Date(startTime)
  const end = new Date(endTime)

  const datePart = start.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
  const startTimePart = start.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })
  const endTimePart = end.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return `${datePart} · ${startTimePart} – ${endTimePart}`
}

export const formatPercent = (
  value: number | null | undefined
): string => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '—'
  }

  return `${Math.round(value)}%`
}

export const formatMinutes = (minutes: number): string => {
  const rounded = Math.round(minutes)
  const hours = Math.floor(rounded / 60)
  const remainder = rounded % 60

  if (hours === 0) return `${remainder}m`

  return remainder === 0 ? `${hours}h` : `${hours}h ${remainder}m`
}