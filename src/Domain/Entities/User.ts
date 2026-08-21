export interface BuildingInfo {
  id: number
  name: string
  status?: string
}

export type ManagerApprovalStatus = 'pending' | 'approved' | 'rejected' | null

export interface User {
  id: number
  username: string
  email: string
  role: 'resident' | 'service_worker' | 'manager'
  firstName: string
  lastName: string
  managerApprovalStatus?: ManagerApprovalStatus
  managed_buildings?: BuildingInfo[]
  active_residency?: {
    building?: BuildingInfo
    unit?: {id: number; unit_number: string}
  } | null
}
