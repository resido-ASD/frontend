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