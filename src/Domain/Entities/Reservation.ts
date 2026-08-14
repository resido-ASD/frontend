export interface Reservation {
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