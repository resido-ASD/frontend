import type { IReservationService } from '@/Domain/Services/Interface/IReservationService'
import type {
  AmenitySessionAvailability,
  ManagedAmenitySession,
} from '@/Domain/Entities/Amenity'
import type { Reservation } from '@/Domain/Entities/Reservation'
import type { ReservationReport } from '@/Domain/Entities/ReservationReport'
import { httpClient } from '@/Infrastructure/Configuration/HttpClient'
import type {
  ApiAmenityAvailability,
  ApiAmenitySession,
  ApiAttendanceReservation,
  ApiReservation,
  ApiReservationReport,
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

const mapAttendance = (item: ApiAttendanceReservation): Reservation => ({
  id: item.id,
  session_id: item.session_id,
  amenity_id: item.amenity_id,
  amenity_name: item.amenity_name,
  building_id: item.building_id,
  building_name: '',
  start_time: item.start_time,
  end_time: item.end_time,
  status: item.status,
  created_at: '',
  updated_at: item.updated_at,
})

const mapSession = (item: ApiAmenitySession): ManagedAmenitySession => ({
  id: item.id,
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

const mapReport = (item: ApiReservationReport): ReservationReport => ({
  generated_at: item.generated_at,
  summary: {
    amenities_count: item.summary.amenities_count,
    ended_sessions_count: item.summary.ended_sessions_count,
    total_reservations: item.summary.total_reservations,
    confirmed_count: item.summary.confirmed_count,
    cancelled_count: item.summary.cancelled_count,
    attended_count: item.summary.attended_count,
    utilization_percentage: item.summary.utilization_percentage,
    cancellation_percentage: item.summary.cancellation_percentage,
    attendance_percentage: item.summary.attendance_percentage,
  },
  buildings: item.buildings.map((building) => ({
    building_id: building.building_id,
    building_name: building.building_name,
    amenities: building.amenities.map((amenity) => ({
      amenity_id: amenity.amenity_id,
      amenity_name: amenity.amenity_name,
      capacity: amenity.capacity,
      ended_sessions_count: amenity.ended_sessions_count,
      available_capacity_time_minutes: amenity.available_capacity_time_minutes,
      reserved_capacity_time_minutes: amenity.reserved_capacity_time_minutes,
      utilization_percentage: amenity.utilization_percentage,
      total_reservations: amenity.total_reservations,
      confirmed_count: amenity.confirmed_count,
      cancelled_count: amenity.cancelled_count,
      attended_count: amenity.attended_count,
      cancellation_percentage: amenity.cancellation_percentage,
      attendance_percentage: amenity.attendance_percentage,
      reservation_details: amenity.reservation_details.map((detail) => ({
        id: detail.id,
        session_id: detail.session_id,
        resident_id: detail.resident_id,
        resident_username: detail.resident_username,
        resident_full_name: detail.resident_full_name,
        start_time: detail.start_time,
        end_time: detail.end_time,
        status: detail.status,
        created_at: detail.created_at,
      })),
    })),
  })),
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

  async getManagerReport(): Promise<ReservationReport> {
    const response = await httpClient.get<ApiReservationReport>(
      '/reservations/reports/'
    )

    return mapReport(response.data)
  }

  async listManagedSessions(): Promise<ManagedAmenitySession[]> {
    const response = await httpClient.get<ApiAmenitySession[]>(
      '/reservations/sessions/'
    )

    return response.data.map(mapSession)
  }

  async markAttended(reservationId: number): Promise<Reservation> {
    const response = await httpClient.patch<ApiAttendanceReservation>(
      `/reservations/${reservationId}/attendance/`
    )

    return mapAttendance(response.data)
  }
}

export const reservationService = new ReservationService()
