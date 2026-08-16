export interface ReservationReportDetail {
  id: number
  session_id: number
  resident_id: number
  resident_username: string
  resident_full_name: string
  start_time: string
  end_time: string
  status: string
  created_at: string
}

export interface AmenityReservationReport {
  amenity_id: number
  amenity_name: string
  capacity: number
  ended_sessions_count: number
  available_capacity_time_minutes: number
  reserved_capacity_time_minutes: number
  utilization_percentage: number
  total_reservations: number
  confirmed_count: number
  cancelled_count: number
  attended_count: number
  cancellation_percentage: number
  attendance_percentage: number
  reservation_details: ReservationReportDetail[]
}

export interface BuildingReservationReport {
  building_id: number
  building_name: string
  amenities: AmenityReservationReport[]
}

export interface ReservationReportSummary {
  amenities_count: number
  ended_sessions_count: number
  total_reservations: number
  confirmed_count: number
  cancelled_count: number
  attended_count: number
  utilization_percentage: number
  cancellation_percentage: number
  attendance_percentage: number
}

export interface ReservationReport {
  generated_at: string
  summary: ReservationReportSummary
  buildings: BuildingReservationReport[]
}
