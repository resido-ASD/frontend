import type { Reservation } from '@/Domain/Entities/Reservation'
import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'

export class GetMyReservationsUseCase {
  constructor(private readonly reservationService: IReservationService) {}

  execute(): Promise<Reservation[]> {
    return this.reservationService.listMyReservations()
  }
}