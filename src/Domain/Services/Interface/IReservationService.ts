import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'
import type { Reservation } from '@/Domain/Entities/Reservation'

export interface IReservationService {
  listAvailability(): Promise<AmenitySessionAvailability[]>
  listMyReservations(): Promise<Reservation[]>
  create(sessionId: number): Promise<Reservation>
  cancel(reservationId: number): Promise<Reservation>
}