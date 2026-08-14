import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'
import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'

export class GetAmenityAvailabilityUseCase {
  constructor(private readonly reservationService: IReservationService) {}

  execute(): Promise<AmenitySessionAvailability[]> {
    return this.reservationService.listAvailability()
  }
}