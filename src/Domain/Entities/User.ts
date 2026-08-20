export interface User {
  id: number
  username: string
  email: string
  role: 'resident' | 'service_worker' | 'manager'
  firstName: string
  lastName: string
  buildingName?: string
  managerApprovalStatus?: 'pending' | 'approved' | 'rejected' | null
}