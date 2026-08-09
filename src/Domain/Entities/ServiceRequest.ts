import type { User } from './User'

export interface ServiceRequest {
  id: number
  title: string
  description: string
  status: string
  resident: User
  assigned_worker: User | null
  building_id: number
  unit_id: number | null
  payment_method: string | null
  budget: number | null
  created_at: string
  updated_at: string
}