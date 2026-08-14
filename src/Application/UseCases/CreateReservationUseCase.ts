import type { Reservation } from '@/Domain/Entities/Reservation'
import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'

export class CreateReservationUseCase {
  constructor(private readonly reservationService: IReservationService) {}

  execute(sessionId: number): Promise<Reservation> {
    return this.reservationService.create(sessionId)
  }
}