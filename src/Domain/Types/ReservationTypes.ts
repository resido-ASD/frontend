import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'
import type { Reservation } from '@/Domain/Entities/Reservation'

export interface AmenitySessionCardProps {
  session: AmenitySessionAvailability
  isBooking: boolean
  onBook: (sessionId: number) => void
}

export interface ReservationRowProps {
  reservation: Reservation
  isCancelling: boolean
  onCancel: (reservationId: number) => void
}