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