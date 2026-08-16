export interface ApiAmenityAvailability {
  id: number
  amenity_id: number
  amenity_name: string
  description: string
  building_id: number
  building_name: string
  capacity: number
  status: string
  confirmed_reservations: number
  remaining_capacity: number
  start_time: string
  end_time: string
}

export interface ApiReservation {
  id: number
  session_id: number
  amenity_id: number
  amenity_name: string
  building_id: number
  building_name: string
  start_time: string
  end_time: string
  status: string
  created_at: string
  updated_at: string
}

export interface ApiReservationReportDetail {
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

export interface ApiAmenityReservationReport {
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
  reservation_details: ApiReservationReportDetail[]
}

export interface ApiBuildingReservationReport {
  building_id: number
  building_name: string
  amenities: ApiAmenityReservationReport[]
}

export interface ApiReservationReportSummary {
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

export interface ApiReservationReport {
  generated_at: string
  summary: ApiReservationReportSummary
  buildings: ApiBuildingReservationReport[]
}

export interface ApiAmenitySession {
  id: number
  amenity_id: number
  amenity_name: string
  building_id: number
  building_name: string
  start_time: string
  end_time: string
  status: string
  created_at: string
  updated_at: string
}

export interface ApiAttendanceReservation {
  id: number
  session_id: number
  amenity_id: number
  amenity_name: string
  building_id: number
  resident_id: number
  resident_username: string
  start_time: string
  end_time: string
  status: string
  updated_at: string
}