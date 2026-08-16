import type { ManagedAmenitySession } from '@/Domain/Entities/Amenity'
import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'

export class GetManagedSessionsUseCase {
  constructor(private readonly reservationService: IReservationService) {}

  execute(): Promise<ManagedAmenitySession[]> {
    return this.reservationService.listManagedSessions()
  }
}
