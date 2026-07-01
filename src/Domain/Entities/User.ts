export interface User {
  id: number
  username: string
  email: string
  role: 'resident' | 'employee' | 'manager'
  firstName: string
  lastName: string
}