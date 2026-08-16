import type { Reservation } from '@/Domain/Entities/Reservation'
import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'

export class MarkReservationAttendedUseCase {
  constructor(private readonly reservationService: IReservationService) {}

  execute(reservationId: number): Promise<Reservation> {
    return this.reservationService.markAttended(reservationId)
  }
}
