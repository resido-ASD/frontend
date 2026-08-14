export interface AmenitySessionAvailability {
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