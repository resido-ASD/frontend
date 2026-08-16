export const ReservationStatus = {
  CONFIRMED: 'confirmed',
  ATTENDED: 'attended',
  CANCELLED: 'cancelled',
} as const

export const reservationStatusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  confirmed: {
    label: 'Confirmed',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
  },
  attended: {
    label: 'Attended',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
  },
  cancelled: {
    label: 'Cancelled',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
  },
}

export const sessionStatusConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  active: {
    label: 'Active',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
  },
  inactive: {
    label: 'Inactive',
    color: 'text-slate-600',
    bgColor: 'bg-slate-100',
  },
}