export interface ApiUser {
  id: number
  first_name: string
  last_name: string
  email: string
  username: string
  role: 'resident' | 'service_worker' | 'manager'
}

export interface ApiServiceRequestDetail {
  id: number
  title: string
  description: string
  status: string
  resident_id: number
  building_id: number
  unit_id: number | null
  assigned_worker_id: number | null
  assigned_by_id: number | null
  assigned_at: string | null
  completed_at: string | null
  payment_method?: string | null
  budget?: number | null
  created_at: string
  updated_at: string
}

export interface ApiServiceRequestListItem {
  id: number
  title: string
  description: string
  status: string
  resident: ApiUser
  assigned_worker: ApiUser | null
  building?: { id: number; name: string }
  unit?: { id: number; unit_number: string } | null
  building_id: number
  unit_id: number | null
  payment_method?: string | null
  budget?: number | null
  created_at: string
  updated_at: string
}