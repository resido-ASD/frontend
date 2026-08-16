import type { ReservationReport } from '@/Domain/Entities/ReservationReport'
import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'

export class GetManagerReservationReportUseCase {
  constructor(private readonly reservationService: IReservationService) {}

  execute(): Promise<ReservationReport> {
    return this.reservationService.getManagerReport()
  }
}
