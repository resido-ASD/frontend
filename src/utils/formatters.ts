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