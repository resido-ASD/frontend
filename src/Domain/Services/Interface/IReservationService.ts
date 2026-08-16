import type { AmenitySessionAvailability, ManagedAmenitySession } from '@/Domain/Entities/Amenity'
import type { Reservation } from '@/Domain/Entities/Reservation'
import type { ReservationReport } from '@/Domain/Entities/ReservationReport'

export interface IReservationService {
  listAvailability(): Promise<AmenitySessionAvailability[]>
  listMyReservations(): Promise<Reservation[]>
  create(sessionId: number): Promise<Reservation>
  cancel(reservationId: number): Promise<Reservation>
  getManagerReport(): Promise<ReservationReport>
  listManagedSessions(): Promise<ManagedAmenitySession[]>
  markAttended(reservationId: number): Promise<Reservation>
}