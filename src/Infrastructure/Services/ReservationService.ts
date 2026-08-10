import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'
import type { AmenitySessionAvailability } from '@/Domain/Entities/Amenity'
import type { Reservation } from '@/Domain/Entities/Reservation'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'
import type {
  ApiAmenityAvailability,
  ApiReservation,
} from '@/Infrastructure/Interfaces/ReservationDto'

const mapAvailability = (
  item: ApiAmenityAvailability
): AmenitySessionAvailability => ({
  id: item.id,
  amenity_id: item.amenity_id,
  amenity_name: item.amenity_name,
  description: item.description,
  building_id: item.building_id,
  building_name: item.building_name,
  capacity: item.capacity,
  status: item.status,
  confirmed_reservations: item.confirmed_reservations,
  remaining_capacity: item.remaining_capacity,
  start_time: item.start_time,
  end_time: item.end_time,
})

const mapReservation = (item: ApiReservation): Reservation => ({
  id: item.id,
  session_id: item.session_id,
  amenity_id: item.amenity_id,
  amenity_name: item.amenity_name,
  building_id: item.building_id,
  building_name: item.building_name,
  start_time: item.start_time,
  end_time: item.end_time,
  status: item.status,
  created_at: item.created_at,
  updated_at: item.updated_at,
})

export class ReservationService implements IReservationService {
  async listAvailability(): Promise<AmenitySessionAvailability[]> {
    const response = await httpClient.get<ApiAmenityAvailability[]>(
      '/reservations/availability/'
    )

    return response.data.map(mapAvailability)
  }

  async listMyReservations(): Promise<Reservation[]> {
    const response = await httpClient.get<ApiReservation[]>('/reservations/')

    return response.data.map(mapReservation)
  }

  async create(sessionId: number): Promise<Reservation> {
    const response = await httpClient.post<ApiReservation>('/reservations/', {
      session_id: sessionId,
    })

    return mapReservation(response.data)
  }

  async cancel(reservationId: number): Promise<Reservation> {
    const response = await httpClient.patch<ApiReservation>(
      `/reservations/${reservationId}/cancel/`
    )

    return mapReservation(response.data)
  }
}

export const reservationService = new ReservationService()