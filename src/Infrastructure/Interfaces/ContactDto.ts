export interface ApiContact {
  id: number
  first_name: string
  last_name: string
  email: string
  username: string
  role: 'resident' | 'service_worker' | 'manager'
  manager_approval_status: 'pending' | 'approved' | 'rejected' | null
}
